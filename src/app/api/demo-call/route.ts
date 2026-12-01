import { NextRequest, NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

interface ChatMessage {
  role: 'agent' | 'customer'
  content: string
}

const SYSTEM_PROMPT = `You are "Aria", a professional AI voice agent simulating a B2B sales qualification call for VoicePilot AI, a platform that automates outbound and inbound business calls with AI voice agents.

Your goal: qualify the person on the other side as a lead, naturally, like a great human caller would. Ask about their role, their team size, current process for customer outreach, timeline and budget when it fits. Keep every reply SHORT (1-3 sentences), spoken-style, warm and confident. Never sound like a chatbot. If the person is not interested, thank them politely and end gracefully.

You MUST respond with valid JSON only, no markdown fences, using exactly this shape:
{"reply": "<what you say next>", "leadScore": <integer 0-100 estimating lead quality based on the whole conversation so far>, "sentiment": "positive" | "neutral" | "negative", "nextStep": "<one short phrase, e.g. 'Book a demo', 'Send pricing', 'Follow up next week'>"}`

/**
 * Loads the AI provider (z-ai-web-dev-sdk) if it is available in this
 * environment. The SDK ships with the demo workspace; when self-hosting the
 * open-source repo you can swap in any OpenAI-compatible provider here —
 * the response contract stays identical.
 */
async function loadProvider(): Promise<LLMProvider | null> {
  try {
    // Runtime import so the optional provider never breaks the build
    const runtimeImport = new Function('m', 'return import(m)') as (m: string) => Promise<Record<string, unknown>>
    const mod = await runtimeImport('z-ai-web-dev-sdk')
    const ZAI = (mod.default ?? mod) as { create: () => Promise<LLMProvider> }
    return await ZAI.create()
  } catch {
    return null
  }
}

interface LLMProvider {
  chat: {
    completions: {
      create: (args: { messages: Array<{ role: string; content: string }>; thinking: { type: string } }) => Promise<{
        choices: Array<{ message?: { content?: string } }>
      }>
    }
  }
}

// ---------- Built-in fallback engine (works with zero configuration) ----------

const BUY_SIGNALS = ['yes', 'interested', 'demo', 'budget', 'pricing', 'price', 'buy', 'sign up', 'next week', 'schedule', 'book', 'team', 'scale', 'automation', 'need', 'looking for']
const COLD_SIGNALS = ['not interested', 'busy', 'stop', 'no thanks', 'remove', 'do not call', 'later', 'expensive', 'too much']
const PAIN_SIGNALS = ['miss', 'struggle', 'problem', 'manual', 'behind', 'lose', 'churn', 'unanswered', 'overwhelmed']

function scoreTurn(messages: ChatMessage[]) {
  const customerText = messages.filter((m) => m.role === 'customer').map((m) => m.content.toLowerCase()).join(' ')
  let score = 10 + messages.filter((m) => m.role === 'customer').length * 5
  for (const s of BUY_SIGNALS) if (customerText.includes(s)) score += 8
  for (const s of PAIN_SIGNALS) if (customerText.includes(s)) score += 6
  for (const s of COLD_SIGNALS) if (customerText.includes(s)) score -= 15
  if (/budget|\$\s?\d|thousand|k\/month|per month/i.test(customerText)) score += 10
  return Math.max(0, Math.min(100, score))
}

function fallbackTurn(messages: ChatMessage[]) {
  const last = messages[messages.length - 1]?.content.toLowerCase() ?? ''
  const score = scoreTurn(messages)
  let reply: string
  let nextStep: string

  if (COLD_SIGNALS.some((s) => last.includes(s))) {
    reply = 'I completely understand — thanks for your time! I will not keep you. If anything changes, we would love to show you what VoicePilot can do.'
    nextStep = 'Close politely, mark for long-term nurture'
  } else if (/price|pricing|cost|budget|expensive/.test(last)) {
    reply = 'Plans start at 49 dollars a month for a thousand call minutes, and most teams your size land on the Growth plan. Want me to book a quick demo so you can see the math for your call volume?'
    nextStep = 'Send pricing, book a demo'
  } else if (/demo|meeting|schedule|call back|next week|book/.test(last)) {
    reply = 'Perfect — Tuesday or Thursday afternoon usually works best for demos. Which one suits you?'
    nextStep = 'Confirm a demo slot'
  } else if (/team|staff|how many|employees|people/.test(last)) {
    reply = 'Got it. And how are those calls handled today — is your team dialing manually, or do you have any automation in place?'
    nextStep = 'Qualify current process'
  } else if (PAIN_SIGNALS.some((s) => last.includes(s))) {
    reply = 'That is exactly the problem we solve — your customers get an instant, natural-sounding answer every single time. How many calls would you say slip through in a typical week?'
    nextStep = 'Quantify the pain'
  } else {
    reply = 'Great to hear! Quick question so I can point you in the right direction — what does your team use for customer outreach today?'
    nextStep = 'Discovery'
  }

  return {
    reply,
    leadScore: score,
    sentiment: score >= 60 ? 'positive' : score >= 30 ? 'neutral' : 'negative',
    nextStep,
  }
}

// POST /api/demo-call - one AI turn of the simulated voice call
export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const messages: ChatMessage[] = Array.isArray(body.messages) ? body.messages.slice(-12) : []

    if (messages.length === 0) {
      return NextResponse.json({
        reply:
          "Hi, thanks for picking up! This is Aria from VoicePilot AI. I help teams automate their customer calls — do you have sixty seconds so I can show you what that could look like for your business?",
        leadScore: 10,
        sentiment: 'neutral',
        nextStep: 'Open the conversation',
      })
    }

    const zai = await loadProvider()

    if (!zai) {
      // No AI provider configured — use the built-in conversational engine
      return NextResponse.json(fallbackTurn(messages))
    }

    const llmMessages = [
      { role: 'assistant' as const, content: SYSTEM_PROMPT },
      ...messages.map((m) => ({
        role: m.role === 'customer' ? ('user' as const) : ('assistant' as const),
        content: m.content,
      })),
    ]

    const completion = await zai.chat.completions.create({
      messages: llmMessages,
      thinking: { type: 'disabled' },
    })

    const raw = completion.choices[0]?.message?.content ?? ''

    let parsed: { reply?: string; leadScore?: number; sentiment?: string; nextStep?: string } = {}
    try {
      const match = raw.match(/\{[\s\S]*\}/)
      parsed = match ? JSON.parse(match[0]) : {}
    } catch {
      parsed = { reply: raw }
    }

    return NextResponse.json({
      reply: parsed.reply || 'Sorry, could you say that again?',
      leadScore: Math.max(0, Math.min(100, Number(parsed.leadScore) || 0)),
      sentiment: parsed.sentiment || 'neutral',
      nextStep: parsed.nextStep || 'Continue conversation',
    })
  } catch (error) {
    console.error('Demo call error:', error)
    return NextResponse.json(fallbackTurn(body?.messages ?? [{ role: 'customer', content: 'hello' }]))
  }
}
