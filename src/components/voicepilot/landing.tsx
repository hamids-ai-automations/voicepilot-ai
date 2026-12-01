'use client'

import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { LiveCall } from './live-call'
import { DEVELOPER, type Plan } from '@/lib/types'
import type { AppView } from './app'
import {
  Phone,
  PhoneCall,
  BrainCircuit,
  Workflow,
  Mic,
  BarChart3,
  BookOpen,
  Globe2,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Menu,
  X,
  Radio,
  Users,
  Clock,
  TrendingUp,
  CalendarCheck,
  Headphones,
  CreditCard,
  Star,
} from 'lucide-react'

interface LandingProps {
  onLaunch: () => void
  onNavigate: (view: AppView) => void
}

const features = [
  {
    icon: BrainCircuit,
    title: 'AI Voice Agents That Sound Human',
    desc: 'Natural, flow-based, and inbound agents powered by LLMs. They banter, empathize, handle objections and never have a bad day.',
  },
  {
    icon: Users,
    title: 'Lead Intelligence Engine',
    desc: 'Every call is scored in real time. Sentiment, buying signals, and next-best-actions surface automatically in your CRM view.',
  },
  {
    icon: Workflow,
    title: 'Campaign Automation',
    desc: 'Import thousands of contacts via CSV, schedule calling windows, and let parallel agents run the entire campaign 24/7.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge Base (RAG)',
    desc: 'Drop in your PDFs and docs. Agents answer product, pricing and policy questions with grounded, accurate information.',
  },
  {
    icon: BarChart3,
    title: 'Deep Call Analytics',
    desc: 'Transcripts, summaries, sentiment trends, agent leaderboards and campaign ROI — all in one dashboard.',
  },
  {
    icon: Globe2,
    title: 'Multilingual From Day One',
    desc: 'Deploy agents across languages and regions. Timezone-aware scheduling keeps calls inside local business hours.',
  },
]

const useCases = [
  { icon: TrendingUp, title: 'Outbound Sales', desc: 'AI cold outreach that qualifies leads and books meetings while your closers close.' },
  { icon: CalendarCheck, title: 'Appointment Setting', desc: 'Confirm, reschedule and remind — no-shows drop by double digits.' },
  { icon: Headphones, title: '24/7 Receptionist', desc: 'Every inbound call answered instantly. Tickets opened, humans escalated.' },
  { icon: CreditCard, title: 'Payment Reminders', desc: 'Polite, compliant collection calls that recover revenue without burning bridges.' },
  { icon: MessageCircle, title: 'Surveys & Feedback', desc: 'NPS and CSAT surveys people actually complete — because it is a conversation.' },
  { icon: ShieldCheck, title: 'Winback Campaigns', desc: 'Re-engage churned customers with personalized, usage-aware offers.' },
]

const steps = [
  {
    step: '01',
    title: 'Create your agent',
    desc: 'Pick a personality, write a prompt, choose a voice. Start from a template or build from scratch — minutes, not months.',
    icon: Mic,
  },
  {
    step: '02',
    title: 'Feed it knowledge',
    desc: 'Upload pricing sheets, FAQs and playbooks. Your agent answers like your best employee on their best day.',
    icon: BookOpen,
  },
  {
    step: '03',
    title: 'Launch campaigns',
    desc: 'Import contacts, set a schedule, hit go. Watch live transcripts and qualified leads flow into your dashboard.',
    icon: Radio,
  },
]

const testimonials = [
  {
    quote:
      'VoicePilot replaced our entire outbound SDR bench for a tenth of the cost. The lead scores are scarily accurate.',
    name: 'Rachel Kim',
    role: 'VP Sales, Harbor FinTech',
  },
  {
    quote:
      'We went from 40% of calls unanswered to 100% answered. Patients book and confirm without anyone lifting a phone.',
    name: 'Dr. Yuki Tanaka',
    role: 'Director, Sakura Dental',
  },
  {
    quote:
      'The payment reminder agent recovered 31% of overdue invoices in the first month. It paid for itself in a week.',
    name: 'Victor Osei',
    role: 'CFO, Accra Solar',
  },
]

const faqs = [
  {
    q: 'Is VoicePilot AI really free and open source?',
    a: 'Yes. The full platform — dashboard, campaign engine, agent builder, knowledge base and analytics — is MIT licensed and self-hostable. You bring your own AI keys.',
  },
  {
    q: 'Which AI providers are supported?',
    a: 'VoicePilot is provider-agnostic by design. The reference implementation ships with an LLM + text-to-speech pipeline, and the agent engine is built to plug into leading voice AI providers.',
  },
  {
    q: 'How does the lead scoring work?',
    a: 'After every conversation turn, the AI evaluates buying signals, sentiment and stated intent, then recomputes a 0-100 lead score with a suggested next step. Try it in the live demo.',
  },
  {
    q: 'Can I use my own phone numbers?',
    a: 'Yes. The number management module supports provisioning and routing for local, mobile and toll-free numbers across 100+ countries with KYC-compliant workflows.',
  },
  {
    q: 'Can I customize it for my business?',
    a: 'Absolutely. Clone the repo, edit the Prisma schema, restyle with Tailwind, and ship your own branded voice SaaS. Commercial use is permitted under the MIT license.',
  },
]

const stats = [
  { value: '1.2M+', label: 'AI calls simulated' },
  { value: '78%', label: 'Avg. lead qualification rate' },
  { value: '100+', label: 'Countries supported' },
  { value: '24/7', label: 'Agents never sleep' },
]

export function Landing({ onLaunch, onNavigate }: LandingProps) {
  const [callOpen, setCallOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [plans, setPlans] = useState<Plan[]>([])

  useEffect(() => {
    fetch('/api/plans')
      .then((r) => r.json())
      .then(setPlans)
      .catch(() => {})
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-slate-950">
      {/* Nav */}
      <header className="sticky top-0 z-50 border-b border-slate-800/60 bg-slate-950/80 backdrop-blur supports-[backdrop-filter]:bg-slate-950/60">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Main">
          <a href="#/" className="flex items-center gap-2.5" onClick={(e) => { e.preventDefault(); onNavigate('landing') }}>
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
              <PhoneCall className="h-4.5 w-4.5" />
            </span>
            <span className="font-bold text-lg tracking-tight">
              VoicePilot <span className="text-emerald-400">AI</span>
            </span>
          </a>
          <div className="hidden md:flex items-center gap-8 text-sm text-slate-300">
            <a href="#features" className="hover:text-emerald-400 transition-colors">Features</a>
            <a href="#how" className="hover:text-emerald-400 transition-colors">How it works</a>
            <a href="#use-cases" className="hover:text-emerald-400 transition-colors">Use cases</a>
            <a href="#pricing" className="hover:text-emerald-400 transition-colors">Pricing</a>
            <a href="#faq" className="hover:text-emerald-400 transition-colors">FAQ</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300"
              onClick={() => setCallOpen(true)}
            >
              <Phone className="h-4 w-4 mr-1.5" /> Try a live call
            </Button>
            <Button
              size="sm"
              className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold"
              onClick={onLaunch}
            >
              Launch dashboard <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </div>
          <button
            className="md:hidden p-2 text-slate-300"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden border-t border-slate-800/60 px-4 py-4 space-y-3 text-sm text-slate-300 bg-slate-950">
            {[
              ['Features', '#features'],
              ['How it works', '#how'],
              ['Use cases', '#use-cases'],
              ['Pricing', '#pricing'],
              ['FAQ', '#faq'],
            ].map(([label, href]) => (
              <a key={href} href={href} className="block hover:text-emerald-400" onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <Button variant="outline" size="sm" className="border-emerald-500/40 text-emerald-400" onClick={() => { setMenuOpen(false); setCallOpen(true) }}>
                <Phone className="h-4 w-4 mr-1" /> Live call
              </Button>
              <Button size="sm" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950" onClick={() => { setMenuOpen(false); onLaunch() }}>
                Dashboard
              </Button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden" aria-label="Hero">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
            <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-emerald-500/10 blur-[120px]" />
            <div className="absolute right-0 top-40 h-72 w-72 rounded-full bg-amber-500/5 blur-[100px]" />
          </div>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-20 pb-16 sm:pt-28 sm:pb-24 text-center">
            <Badge variant="outline" className="mb-6 border-emerald-500/30 bg-emerald-500/10 text-emerald-400 px-4 py-1.5">
              <Radio className="h-3.5 w-3.5 mr-2" /> Open source AI voice calling platform
            </Badge>
            <h1 className="mx-auto max-w-4xl text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1]">
              AI voice agents that call,
              <br className="hidden sm:block" /> qualify and <span className="text-emerald-400">close</span> — around the clock
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
              VoicePilot AI automates outbound campaigns, answers every inbound call, and scores every
              lead in real time — with human-sounding agents you can launch in minutes.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-base px-7 h-12"
                onClick={() => setCallOpen(true)}
              >
                <Phone className="h-5 w-5 mr-2" /> Try a live AI call
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-slate-700 text-slate-200 hover:bg-slate-800/60 hover:text-white text-base px-7 h-12"
                onClick={onLaunch}
              >
                Open the dashboard <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </div>
            <p className="mt-4 text-sm text-slate-500">No signup. The demo call runs on a real AI.</p>

            {/* live call visual */}
            <div className="mx-auto mt-14 max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/70 shadow-2xl shadow-emerald-500/5 p-5 text-left">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                  </span>
                  <span className="text-sm font-medium text-slate-200">Aria — Sales Qualifier</span>
                </div>
                <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 text-xs">
                  Lead score 82
                </Badge>
              </div>
              <div className="space-y-3 text-sm">
                <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 text-slate-200">
                  Hi Sarah, this is Aria from Brightlane. Is now a good time to talk about your renewal?
                </p>
                <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-slate-700/60 px-4 py-2.5 text-slate-200">
                  Actually yes — our current provider is getting expensive.
                </p>
                <p className="max-w-[85%] rounded-2xl rounded-bl-sm bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 text-slate-200">
                  I hear that a lot. If I could cut your cost by 30% and handle the migration, would a 20-minute demo Tuesday work?
                </p>
                <p className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-slate-700/60 px-4 py-2.5 text-slate-200">
                  Tuesday 3 PM works. Send an invite.
                </p>
              </div>
              <div className="mt-4 flex items-center gap-4 border-t border-slate-800 pt-3 text-xs text-slate-400">
                <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5 text-emerald-400" /> 04:12</span>
                <span className="flex items-center gap-1.5"><TrendingUp className="h-3.5 w-3.5 text-emerald-400" /> Qualified — demo booked</span>
                <span className="ml-auto font-mono text-emerald-400/70">auto-transcribed + scored</span>
              </div>
            </div>

            {/* stats */}
            <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-3xl font-extrabold text-emerald-400">{s.value}</div>
                  <div className="mt-1 text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="border-t border-slate-800/60 py-20 sm:py-28" aria-label="Features">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Everything a calling team needs</h2>
              <p className="mt-4 text-slate-400">
                A complete stack: agent builder, campaign engine, knowledge base, CRM, analytics and billing — no stitching five tools together.
              </p>
            </div>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <article
                  key={f.title}
                  className="group rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:border-emerald-500/40 hover:bg-slate-900/70 transition-all"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                    <f.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-semibold text-lg text-slate-100">{f.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{f.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-t border-slate-800/60 py-20 sm:py-28 bg-slate-900/30" aria-label="How it works">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">From zero to first campaign in 15 minutes</h2>
              <p className="mt-4 text-slate-400">No code. No call centers. No scripts to memorize.</p>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-8">
              {steps.map((s, i) => (
                <div key={s.step} className="relative rounded-2xl border border-slate-800 bg-slate-950/60 p-7">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-3xl font-bold text-slate-800">{s.step}</span>
                  </div>
                  <h3 className="mt-5 font-semibold text-lg">{s.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{s.desc}</p>
                  {i < steps.length - 1 && (
                    <ArrowRight className="hidden md:block absolute top-1/2 -right-5 h-5 w-5 text-emerald-500/50" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Use cases */}
        <section id="use-cases" className="border-t border-slate-800/60 py-20 sm:py-28" aria-label="Use cases">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">One platform, every call scenario</h2>
              <p className="mt-4 text-slate-400">Sales, support, collections, research — if it can be a phone call, VoicePilot can run it.</p>
            </div>
            <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {useCases.map((u) => (
                <article key={u.title} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:border-amber-500/40 transition-colors">
                  <u.icon className="h-6 w-6 text-amber-400" />
                  <h3 className="mt-4 font-semibold text-lg">{u.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{u.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="border-t border-slate-800/60 py-20 sm:py-28 bg-slate-900/30" aria-label="Pricing">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Simple, credit-based pricing</h2>
              <p className="mt-4 text-slate-400">
                Self-host the open-source edition free forever. Cloud plans scale with your call volume.
              </p>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {plans.map((p) => (
                <article
                  key={p.id}
                  className={`relative rounded-2xl border p-7 ${
                    p.popular
                      ? 'border-emerald-500/60 bg-slate-950 shadow-xl shadow-emerald-500/10'
                      : 'border-slate-800 bg-slate-950/60'
                  }`}
                >
                  {p.popular && (
                    <Badge className="absolute -top-3 left-6 bg-emerald-500 text-slate-950 font-semibold">Most popular</Badge>
                  )}
                  <h3 className="font-semibold text-lg">{p.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{p.tagline}</p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-4xl font-extrabold text-slate-100">${p.priceMonthly}</span>
                    <span className="text-slate-500 text-sm">/month</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">
                    {p.credits.toLocaleString()} call credits · or ${p.priceYearly}/year (save 2 months)
                  </p>
                  <ul className="mt-6 space-y-2.5 text-sm text-slate-300">
                    {p.features.split('|').map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    className={`mt-7 w-full ${
                      p.popular
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold'
                        : 'border border-slate-700 bg-transparent hover:bg-slate-800 text-slate-200'
                    }`}
                    variant={p.popular ? 'default' : 'outline'}
                    onClick={onLaunch}
                  >
                    Start with {p.name}
                  </Button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-t border-slate-800/60 py-20 sm:py-28" aria-label="Testimonials">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Teams already run on VoicePilot</h2>
            </div>
            <div className="mt-14 grid md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <figure key={t.name} className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
                  <div className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-sm text-slate-300 leading-relaxed">“{t.quote}”</blockquote>
                  <figcaption className="mt-5 flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-semibold">
                      {t.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                    <div>
                      <div className="text-sm font-medium text-slate-200">{t.name}</div>
                      <div className="text-xs text-slate-500">{t.role}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-slate-800/60 py-20 sm:py-28 bg-slate-900/30" aria-label="FAQ">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="text-center">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Frequently asked questions</h2>
            </div>
            <div className="mt-12 space-y-4">
              {faqs.map((f) => (
                <details key={f.q} className="group rounded-xl border border-slate-800 bg-slate-950/60 px-6 py-5 open:border-emerald-500/30">
                  <summary className="cursor-pointer list-none flex items-center justify-between font-medium text-slate-100 marker:hidden">
                    {f.q}
                    <span className="ml-4 text-emerald-400 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-slate-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="border-t border-slate-800/60 py-20 sm:py-28" aria-label="Get started">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Your next 10,000 calls could
              <br className="hidden sm:block" /> run themselves
            </h2>
            <p className="mt-5 text-slate-400 max-w-xl mx-auto">
              Deploy VoicePilot AI on your own infrastructure today — free, open source, and yours to customize.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-base px-7 h-12" onClick={() => setCallOpen(true)}>
                <Phone className="h-5 w-5 mr-2" /> Experience a live call
              </Button>
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-200 hover:bg-slate-800/60 text-base px-7 h-12" onClick={onLaunch}>
                Explore the dashboard
              </Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/60 bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500 text-slate-950">
                <PhoneCall className="h-4.5 w-4.5" />
              </span>
              <span className="font-bold text-lg">VoicePilot <span className="text-emerald-400">AI</span></span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-slate-400 leading-relaxed">
              The open-source AI voice calling agents and lead intelligence platform. Built by {DEVELOPER.name}.
            </p>
            <a
              href={DEVELOPER.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-medium text-emerald-400 hover:bg-emerald-500/20 transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Hire the developer — WhatsApp {DEVELOPER.whatsappDisplay}
            </a>
          </div>
          <nav aria-label="Product">
            <h3 className="text-sm font-semibold text-slate-200">Product</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li><a href="#features" className="hover:text-emerald-400">Features</a></li>
              <li><a href="#use-cases" className="hover:text-emerald-400">Use cases</a></li>
              <li><a href="#pricing" className="hover:text-emerald-400">Pricing</a></li>
              <li><button onClick={onLaunch} className="hover:text-emerald-400">Live dashboard</button></li>
            </ul>
          </nav>
          <nav aria-label="Developer">
            <h3 className="text-sm font-semibold text-slate-200">Developer</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <a href={DEVELOPER.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">
                  WhatsApp {DEVELOPER.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400">
                  GitHub repository
                </a>
              </li>
              <li>Licensed under MIT</li>
            </ul>
          </nav>
        </div>
        <div className="border-t border-slate-800/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
            <p>© {new Date().getFullYear()} VoicePilot AI · Developed by {DEVELOPER.name}</p>
            <p>AI voice agents · Lead intelligence · Campaign automation</p>
          </div>
        </div>
      </footer>

      <LiveCall open={callOpen} onOpenChange={setCallOpen} />
    </div>
  )
}
