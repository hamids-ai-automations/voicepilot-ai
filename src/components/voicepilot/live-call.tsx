'use client'

import { useEffect, useRef, useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import {
  Phone,
  PhoneOff,
  Send,
  Volume2,
  Loader2,
  BrainCircuit,
  Sparkles,
  Radio,
} from 'lucide-react'
import type { DemoTurn } from '@/lib/types'

interface Message {
  role: 'agent' | 'customer'
  content: string
}

interface LiveCallProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const sentimentColor: Record<string, string> = {
  positive: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  neutral: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  negative: 'bg-rose-500/15 text-rose-400 border-rose-500/30',
}

export function LiveCall({ open, onOpenChange }: LiveCallProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const [listening, setListening] = useState<string | null>(null)
  const [insight, setInsight] = useState<DemoTurn | null>(null)
  const startedRef = useRef(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open && !startedRef.current) {
      startedRef.current = true
      queueMicrotask(() => {
        setThinking(true)
        fetch('/api/demo-call', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: [] }),
        })
          .then((r) => r.json())
          .then((turn: DemoTurn) => {
            setMessages([{ role: 'agent', content: turn.reply }])
            setInsight(turn)
          })
          .catch(() => {})
          .finally(() => setThinking(false))
      })
    }
  }, [open])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, thinking])

  function send() {
    const text = input.trim()
    if (!text || thinking) return
    const next: Message[] = [...messages, { role: 'customer', content: text }]
    setMessages(next)
    setInput('')
    setThinking(true)
    fetch('/api/demo-call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: next }),
    })
      .then((r) => r.json())
      .then((turn: DemoTurn) => {
        setMessages((m) => [...m, { role: 'agent', content: turn.reply }])
        setInsight(turn)
      })
      .catch(() => {})
      .finally(() => setThinking(false))
  }

  function speakWithBrowser(text: string) {
    try {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 1.05
      utterance.onend = () => setListening(null)
      utterance.onerror = () => setListening(null)
      window.speechSynthesis.speak(utterance)
    } catch {
      setListening(null)
    }
  }

  function listen(text: string) {
    setListening(text)
    fetch('/api/voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
      .then(async (r) => {
        if (!r.ok) {
          // No TTS provider configured — fall back to browser speech synthesis
          speakWithBrowser(text)
          return
        }
        const blob = await r.blob()
        const url = URL.createObjectURL(blob)
        const audio = new Audio(url)
        audio.onended = () => {
          setListening(null)
          URL.revokeObjectURL(url)
        }
        audio.play().catch(() => setListening(null))
      })
      .catch(() => speakWithBrowser(text))
  }

  function reset() {
    setMessages([])
    setInsight(null)
    startedRef.current = false
    setThinking(false)
    setInput('')
  }

  const score = insight?.leadScore ?? 0

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v)
        if (!v) reset()
      }}
    >
      <DialogContent className="max-w-4xl w-[95vw] max-h-[90vh] overflow-hidden p-0 gap-0 border-slate-800 bg-slate-900/95 backdrop-blur">
        <DialogHeader className="px-6 pt-5 pb-4 border-b border-slate-800">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="relative flex h-3 w-3">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500" />
              </span>
              <div>
                <DialogTitle className="text-left text-base font-semibold text-slate-100 flex items-center gap-2">
                  Live AI Call — Aria, Sales Qualifier
                  <Badge variant="outline" className="border-emerald-500/40 text-emerald-400">
                    <Radio className="h-3 w-3 mr-1" /> ON AIR
                  </Badge>
                </DialogTitle>
                <DialogDescription className="text-left text-xs text-slate-400">
                  This is a real AI conversation. Aria listens, responds and scores the lead live — try being a difficult customer.
                </DialogDescription>
              </div>
            </div>
            <Button
              size="sm"
              variant="destructive"
              className="rounded-full"
              onClick={() => {
                onOpenChange(false)
                reset()
              }}
            >
              <PhoneOff className="h-4 w-4 mr-1" /> End call
            </Button>
          </div>
        </DialogHeader>

        <div className="grid md:grid-cols-[1fr_260px] h-[62vh]">
          {/* transcript */}
          <div className="flex flex-col min-h-0 border-r border-slate-800">
            <div ref={scrollRef} className="flex-1 overflow-y-auto px-6 py-5 space-y-4 vp-scroll">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'customer' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === 'customer'
                        ? 'bg-slate-700/60 text-slate-100 rounded-br-sm'
                        : 'bg-emerald-500/10 border border-emerald-500/20 text-slate-100 rounded-bl-sm'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold opacity-70">
                        {m.role === 'customer' ? 'You' : 'Aria (AI)'}
                      </span>
                      {m.role === 'agent' && (
                        <button
                          onClick={() => listen(m.content)}
                          className="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:text-emerald-300"
                        >
                          {listening === m.content ? (
                            <>
                              <Loader2 className="h-3 w-3 animate-spin" /> speaking…
                            </>
                          ) : (
                            <>
                              <Volume2 className="h-3 w-3" /> listen
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    {m.content}
                  </div>
                </div>
              ))}
              {thinking && (
                <div className="flex justify-start">
                  <div className="rounded-2xl rounded-bl-sm bg-emerald-500/10 border border-emerald-500/20 px-4 py-3">
                    <span className="inline-flex gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '120ms' }} />
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-bounce" style={{ animationDelay: '240ms' }} />
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="border-t border-slate-800 p-4 flex items-center gap-3">
              <Input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send()}
                placeholder="Speak as the customer… e.g. &quot;I run a dental clinic, we miss half our calls&quot;"
                className="flex-1 bg-slate-800/60 border-slate-700 placeholder:text-slate-500"
                aria-label="Type what you say on the call"
              />
              <Button onClick={send} disabled={thinking || !input.trim()} className="bg-emerald-500 hover:bg-emerald-400 text-slate-950">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* lead intelligence panel */}
          <div className="hidden md:flex flex-col gap-5 p-5 bg-slate-900/60 overflow-y-auto vp-scroll">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <BrainCircuit className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> Live lead intelligence
              </h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Lead score</span>
                <span className="font-bold text-emerald-400">{score}/100</span>
              </div>
              <Progress value={score} className="h-2 bg-slate-800" />
              <p className="text-[11px] text-slate-500">Recomputed by the AI after every turn</p>
            </div>
            <div className="space-y-2">
              <span className="text-xs text-slate-400 block">Sentiment</span>
              <Badge
                variant="outline"
                className={sentimentColor[insight?.sentiment ?? 'neutral'] ?? sentimentColor.neutral}
              >
                {(insight?.sentiment ?? 'neutral').toUpperCase()}
              </Badge>
            </div>
            <div className="space-y-2">
              <span className="text-xs text-slate-400 block">Suggested next step</span>
              <div className="text-sm font-medium text-slate-200 flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
                {insight?.nextStep ?? 'Opening the conversation'}
              </div>
            </div>
            <div className="mt-auto rounded-xl border border-slate-800 bg-slate-950/60 p-3">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                Real LLM + text-to-speech power every reply
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
