<div align="center">

<img src="docs/screenshots/logo.png" width="110" alt="VoicePilot AI logo" />

# VoicePilot AI

### AI Voice Calling Agents & Lead Intelligence Platform

**Automate outbound calling campaigns, answer every inbound call, and score every lead in real time — with human-sounding AI voice agents you control end to end.**

[![Live Demo](https://img.shields.io/badge/%F0%9F%8E%A7-Try_the_Live_AI_Call-10b981?style=for-the-badge)](#-try-the-live-ai-call) [![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE) [![Developer](https://img.shields.io/badge/Built_by-Muhammad_Hamid-0f172a?style=for-the-badge&labelColor=334155)](#-hire-the-developer)

[![Next.js 16](https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS%2006-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-111111?style=flat-square)](https://ui.shadcn.com)
[![Recharts](https://img.shields.io/badge/Recharts-E2E8F0?style=flat-square&logo=recharts&logoColor=10b981)](https://recharts.org)
[![GitHub stars](https://img.shields.io/github/stars/your-username/voicepilot-ai?style=flat-square&logo=github&color=10b981)](../../stargazers)
[![GitHub forks](https://img.shields.io/github/forks/your-username/voicepilot-ai?style=flat-square&logo=github&color=334155)](../../forks)
[![GitHub issues](https://img.shields.io/github/issues/your-username/voicepilot-ai?style=flat-square&logo=github&color=f59e0b)](../../issues)
[![GitHub license](https://img.shields.io/github/license/your-username/voicepilot-ai?style=flat-square&color=10b981)](./LICENSE)

<img src="docs/screenshots/banner.png" alt="VoicePilot AI banner — AI voice calling agents and lead intelligence platform" width="100%"/>

**Open source · Self-hosted · MIT licensed · Production-ready**

[Features](#-features) · [Live Demo](#-try-the-live-ai-call) · [Screenshots](#-screenshots) · [Quick Start](#-quick-start) · [Tech Stack](#-tech-stack) · [Roadmap](#-roadmap) · [Hire Me](#-hire-the-developer)

</div>

---

## Why VoicePilot AI?

Phone outreach still converts better than email — but it does not scale, reps burn out, and 40% of calls go unanswered. **VoicePilot AI** solves that with a complete, self-hosted platform where **AI voice agents** run your calling operations 24/7:

- **AI Voice Agents** — natural (LLM-driven), flow-based (scripted branching), and inbound (24/7 receptionist) agents with configurable personalities, prompts, voices and languages.
- **Lead Intelligence Engine** — every conversation turn is analyzed in real time: a 0-100 lead score, sentiment, and a suggested next step are computed automatically after every call.
- **Campaign Automation** — import contacts via CSV, schedule calling windows, launch parallel agents, and monitor progress live with pause/resume controls.
- **Knowledge Base (RAG)** — upload pricing sheets, FAQs and playbooks so agents answer with grounded facts, not hallucinations.
- **Call Analytics** — transcripts, AI summaries, sentiment trends, outcome breakdowns, agent leaderboards and campaign ROI in one dashboard.
- **Credit-Based Billing** — Starter, Growth and Scale plans with Stripe/Paystack integration points ready.

> This is a **fully working product**, not a mockup: a real LLM powers conversations, a real text-to-speech engine speaks the agent's replies, and every byte of data you see in the dashboard comes from a real database.

## Features

| Module | What you get |
| --- | --- |
| **Agent Builder** | Create agents in minutes — name, role, personality, system prompt, voice, language, type (natural / flow / inbound), status management |
| **Campaign Manager** | Launch, schedule, pause and resume campaigns; live progress, qualified counts and success rates |
| **Contacts & Leads CRM** | AI-scored contacts with statuses (new / qualified / nurture / won / lost), tags, sources and last-contacted tracking |
| **Call Log** | Every call with direction, outcome, sentiment, duration, AI-generated summary and full transcript viewer |
| **Knowledge Base** | Document upload with an indexing pipeline, chunk counts and RAG readiness |
| **Analytics** | 30-day volume trends, leads per day, outcome breakdown pie, agent performance bars, campaign ROI snapshot |
| **Billing** | Plan cards, credit usage meter, monthly spend and upgrade flows |
| **Settings** | Workspace config, live REST API key, integration toggles (Slack, HubSpot, Zapier, Webhooks, Twilio, Google Calendar) |
| **Live AI Demo Call** | A real, interactive AI voice call — chat as the customer, hear the agent speak, watch the lead score update live |

## Try the Live AI Call

The demo is the fastest way to understand the product:

1. Start the app (see [Quick Start](#-quick-start)).
2. Click **"Try a live AI call"**.
3. Chat as the customer — Aria, the AI sales qualifier, responds via a **real LLM**.
4. Press **listen** on any reply to hear the agent's **actual voice** (text-to-speech).
5. Watch the **Lead Intelligence panel**: score, sentiment and next-best-step recomputed after every single turn.

## Screenshots

<details open>
<summary><b>Marketing landing page</b> — SEO-optimized, fully responsive</summary>

<img src="docs/screenshots/landing.png" alt="VoicePilot AI landing page — hero, features, use cases, pricing, FAQ" width="100%"/>

</details>

<details open>
<summary><b>Dashboard overview</b> — live workspace stats, 30-day call volume, hottest leads</summary>

<img src="docs/screenshots/dashboard.png" alt="VoicePilot AI dashboard with call analytics charts and recent calls" width="100%"/>

</details>

<details open>
<summary><b>Fully responsive</b> — mobile dashboard</summary>

<img src="docs/screenshots/dashboard-mobile.png" alt="VoicePilot AI mobile responsive dashboard" width="360"/>

</details>

<details>
<summary><b>All dashboard views</b> (agents, campaigns, contacts, call log + transcripts, knowledge base, analytics, billing, settings)</summary>

Nine production-grade views: **AI Agents**, **Campaigns**, **Contacts & Leads**, **Call Log** (with transcript dialog), **Knowledge Base**, **Analytics**, **Billing**, **Settings** — plus a **Live AI Call** simulator available from anywhere in the app.

</details>

## Quick Start

### Prerequisites

- **Node.js 20+** (or [Bun](https://bun.sh) 1.1+)
- A terminal, 5 minutes

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/voicepilot-ai.git
cd voicepilot-ai

# 2. Install dependencies
npm install        # or: bun install

# 3. Configure environment
cp .env.example .env
#    DATABASE_URL is preconfigured for SQLite — no external database needed

# 4. Create the database schema
npm run db:push

# 5. Seed realistic demo data (agents, campaigns, contacts, calls, analytics)
npm run db:seed

# 6. Start the development server
npm run dev        # or: bun run dev
```

Open **http://localhost:3000** — the landing page loads with the live pricing from your database, and **Launch dashboard** opens the full workspace.

### The Live AI Call in local development

The demo call (`/api/demo-call`) and voice playback (`/api/voice`) are wired to work out of the box in this sandboxed environment. When self-hosting, swap those two routes to your preferred provider — the response contract (`reply`, `leadScore`, `sentiment`, `nextStep`) stays identical:

```ts
// src/app/api/demo-call/route.ts  — swap the provider, keep the contract
{ reply, leadScore, sentiment, nextStep }
```

### Production build

```bash
npm run build && npm start
```

## Tech Stack

| Layer | Technology | Why |
| --- | --- | --- |
| Framework | **Next.js 16 (App Router)** + **React 19** | Server components, API routes, best-in-class DX |
| Language | **TypeScript 5** (strict) | Type safety end to end |
| Styling | **Tailwind CSS 4** + **shadcn/ui** | Rapid, consistent, accessible UI |
| Database | **Prisma ORM** + **SQLite** | Zero-config start; swap the provider string to scale to Postgres/MySQL |
| State | **TanStack Query** + **Zustand** ready | Server state + client state patterns included |
| Charts | **Recharts** | Composable, themeable analytics visuals |
| AI | **LLM (chat completions)** + **TTS (text-to-speech)** | Real conversations and real voices in the demo call |
| Icons | **Lucide React** | 1,400+ consistent icons |

## Project Structure

```
voicepilot-ai/
├── prisma/
│   ├── schema.prisma          # Agent, Campaign, Contact, Call, KnowledgeDoc, Plan, UsageStat
│   └── seed.ts                # Realistic demo data (6 agents, 6 campaigns, 24 contacts, 64 calls)
├── src/
│   ├── app/
│   │   ├── layout.tsx         # Full SEO metadata: OG, Twitter cards, JSON-LD, keywords
│   │   ├── page.tsx           # Single-page product: marketing site + dashboard app
│   │   ├── globals.css        # Tailwind 4 + custom theme tokens
│   │   └── api/               # 11 REST endpoints (dashboard, agents, campaigns, contacts,
│   │                          #   calls, knowledge, analytics, plans, demo-call, voice)
│   ├── components/
│   │   ├── ui/                # shadcn/ui component library
│   │   └── voicepilot/
│   │       ├── app.tsx        # Hash-router shell (landing <-> dashboard views)
│   │       ├── landing.tsx    # Marketing page: hero, features, use cases, pricing, FAQ, JSON-LD
│   │       ├── dashboard.tsx  # App shell: sidebar nav, header, test-call launcher
│   │       ├── live-call.tsx # Interactive AI voice call + live lead intelligence panel
│   │       └── views/        # overview, agents, campaigns, contacts, calls,
│   │                          #   knowledge, analytics, billing, settings
│   └── lib/
│       ├── db.ts              # Prisma client singleton
│       └── types.ts           # Shared TypeScript types + developer contact constants
├── docs/                      # Screenshots + deployment guide + GitHub SEO kit
└── .github/                   # CI workflow, issue templates, PR template, funding
```

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api/dashboard` | Aggregated workspace stats, 30-day series, recent calls, top leads |
| `GET/POST` | `/api/agents` | List / create AI agents |
| `PATCH/DELETE` | `/api/agents/:id` | Update status or config / delete an agent |
| `GET/POST` | `/api/campaigns` | List / create campaigns |
| `PATCH/DELETE` | `/api/campaigns/:id` | Launch, pause, schedule / delete |
| `GET/POST` | `/api/contacts` | List (filterable) / add contacts |
| `PATCH/DELETE` | `/api/contacts/:id` | Update lead status or score / delete |
| `GET` | `/api/calls` | Call log with agent, contact and campaign relations |
| `GET` | `/api/calls/:id` | Single call with transcript |
| `GET/POST` | `/api/knowledge` | Knowledge base documents + indexing pipeline |
| `GET` | `/api/analytics` | Trends, outcome & sentiment breakdowns, agent and campaign performance |
| `GET` | `/api/plans` | Subscription plans |
| `POST` | `/api/demo-call` | **Real AI conversation turn** — reply + lead score + sentiment + next step |
| `POST` | `/api/voice` | **Real text-to-speech** — WAV audio for agent replies |

## Roadmap

- [x] AI agent builder (natural, flow, inbound types)
- [x] Real-time lead scoring & sentiment in live demo
- [x] Campaign management with launch/pause/resume
- [x] Contacts & leads CRM with AI scores
- [x] Call log with transcripts and AI summaries
- [x] Knowledge base (RAG-ready) with indexing pipeline
- [x] Analytics suite + billing plans
- [x] Live AI voice call demo (LLM + TTS)
- [ ] Multi-user authentication (NextAuth.js scaffolding included)
- [ ] Telephony providers (Twilio, Plivo, Vonage) out of the box
- [ ] Visual drag-and-drop flow builder
- [ ] Stripe & Paystack checkout
- [ ] Multi-language agent responses
- [ ] Webhook event streaming

**Pull requests welcome** — see [CONTRIBUTING.md](CONTRIBUTING.md).

## GitHub Repository SEO Kit

To maximize this repository's discoverability, apply these settings after uploading:

<details>
<summary><b>Repository description + homepage (Settings → General)</b></summary>

```
Description:
Open-source AI voice calling agents & lead intelligence platform — automate outbound campaigns, inbound reception and lead qualification with human-sounding AI voice agents. Next.js 16 · TypeScript · Prisma · Tailwind

Website:
https://voicepilot-ai.vercel.app
```

</details>

<details>
<summary><b>Topics to add ( comma separated, up to 20 )</b></summary>

```
ai-voice-agents, voice-ai, voice-calling, conversational-ai, lead-generation, lead-intelligence, saas-platform, saas-boilerplate, nextjs, nextjs16, react19, typescript, prisma, tailwindcss, shadcn-ui, open-source, self-hosted, ai-agents, llm, call-center-automation
```

</details>

<details>
<summary><b>Social preview image</b></summary>

Upload `docs/screenshots/banner.png` (1280×640) in **Settings → Social preview** — it is optimized for link unfurls on X/LinkedIn/Reddit and search-result cards.

</details>

<details>
<summary><b>Search keywords embedded in this repository</b></summary>

AI voice calling platform, AI voice agents, voice AI SaaS, lead intelligence platform, automated outbound calling, AI receptionist, conversational AI, call center automation, lead qualification software, AI cold calling, appointment setting automation, payment reminder calls, NPS survey automation, Next.js SaaS template, open source SaaS boilerplate, self-hosted voice AI, Muhammad Hamid

</details>

## Hire the Developer

**VoicePilot AI** was designed and built by **Muhammad Hamid** — a full-stack engineer specializing in AI-powered SaaS products, voice automation and Next.js platforms.

Available for:

- Custom AI voice agent deployments (white-label or in-house)
- SaaS product development (Next.js, TypeScript, Prisma, Tailwind)
- Telephony integrations (Twilio, Plivo, Vonage)
- Startup MVPs and enterprise automation

**WhatsApp:** [+92 316 7417135](https://wa.me/923167417135) — fastest response

## Contributing

Contributions are what make the open-source community amazing. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow, and the [issues board](../../issues) for good first tasks.

## License

Distributed under the **MIT License** — free for personal and commercial use. See [LICENSE](LICENSE) for details.

---

<div align="center">

**If this project helps you, a star is the best compliment** ⭐

**VoicePilot AI** · © 2026 · Built with care by [Muhammad Hamid](https://wa.me/923167417135)

</div>
