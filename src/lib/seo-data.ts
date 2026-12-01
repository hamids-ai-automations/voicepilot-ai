import type { Plan } from './types'

export const REPO_URL = 'https://github.com/hamids-ai-automations/voicepilot-ai'
export const AUTHOR_GITHUB_URL = 'https://github.com/hamids-ai-automations'
export const AUTHOR_PORTFOLIO_URL = 'https://marvis.web.app/'

export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : 'http://localhost:3000')
  return raw.replace(/\/$/, '')
}

export interface FaqItem {
  q: string
  a: string
}

export const LANDING_FAQS: FaqItem[] = [
  {
    q: 'Is VoicePilot AI really free and open source?',
    a: 'Yes. The entire VoicePilot AI platform — dashboard, agent builder, campaign automation engine, RAG knowledge base, CRM, and analytics — is MIT licensed and self-hostable for personal and commercial use. You only bring your own LLM, text-to-speech, and telephony keys when deploying to production.',
  },
  {
    q: 'Which LLM and text-to-speech providers are supported?',
    a: 'VoicePilot AI is provider-agnostic by design. Local development includes a zero-config conversational fallback and browser speech synthesis, while the isolated /api/demo-call and /api/voice adapters let you plug in OpenAI, Google Gemini, Anthropic, ElevenLabs, Deepgram, or any OpenAI-compatible model.',
  },
  {
    q: 'How does real-time AI lead scoring work?',
    a: 'After every conversation turn, the Lead Intelligence engine evaluates buying intent, pain signals, objection patterns, and sentiment, then updates a 0–100 lead score with a recommended next-best action. You can test the live scoring loop directly in the interactive AI call demo.',
  },
  {
    q: 'How does the RAG Knowledge Base prevent hallucinations?',
    a: 'Upload product pricing sheets, compliance policies, playbooks, and FAQs (PDF, Markdown, TXT, or URLs) into the Knowledge Base pipeline. Documents are chunked and indexed so voice agents answer customer questions using grounded company facts instead of guessing.',
  },
  {
    q: 'Can I connect Twilio, Plivo, or Vonage phone numbers?',
    a: 'Yes. You can connect bring-your-own-carrier telephony providers such as Twilio, Plivo, or Vonage via webhook routes and stream inbound or outbound audio across local, mobile, and toll-free numbers.',
  },
  {
    q: 'Can I use SQLite locally and switch to PostgreSQL in production?',
    a: 'Yes. VoicePilot AI ships with SQLite configured in Prisma for zero-setup local development. For production scaling on Vercel, Docker, or a VPS, switch the Prisma datasource provider to postgresql or mysql and set DATABASE_URL.',
  },
  {
    q: 'Can I customize and white-label VoicePilot AI for a commercial SaaS?',
    a: 'Yes. Under the MIT License, you can clone the repository, extend the Prisma schema, customize the Tailwind CSS and shadcn/ui theme, connect Stripe or Paystack billing, and launch your own branded voice AI SaaS.',
  },
]

export const DEFAULT_PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: 49,
    priceYearly: 470,
    credits: 1000,
    tagline: 'For small teams testing AI calling',
    features: '1,000 call minutes|3 voice agents|1 phone number|CSV contact import|Email support',
    popular: false,
    order: 1,
  },
  {
    id: 'growth',
    name: 'Growth',
    priceMonthly: 149,
    priceYearly: 1430,
    credits: 5000,
    tagline: 'For scaling outbound teams',
    features: '5,000 call minutes|15 voice agents|5 phone numbers|CRM integrations|Call analytics|Priority support',
    popular: true,
    order: 2,
  },
  {
    id: 'scale',
    name: 'Scale',
    priceMonthly: 399,
    priceYearly: 3830,
    credits: 15000,
    tagline: 'For high-volume operations',
    features: '15,000 call minutes|Unlimited agents|20 phone numbers|Knowledge base (RAG)|Custom voice cloning|SSO & audit logs|Dedicated success manager',
    popular: false,
    order: 3,
  },
]
