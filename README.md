<div align="center">

<img src="docs/screenshots/logo.png" width="108" alt="VoicePilot AI — Open-source AI voice calling agents logo" />

# VoicePilot AI

### Open-Source AI Voice Calling Agents & Lead Intelligence Platform

**Automate outbound calling campaigns, run a 24/7 inbound AI receptionist, and score every lead in real time — self-hosted on Next.js 16, TypeScript, Prisma, and Tailwind CSS.**

[![Try Live AI Call](https://img.shields.io/badge/%F0%9F%8E%A7-Try_the_Live_AI_Call-10b981?style=for-the-badge)](#-try-the-live-ai-call) [![License: MIT](https://img.shields.io/badge/License-MIT-10b981?style=for-the-badge)](LICENSE) [![Hire the Developer](https://img.shields.io/badge/Built_by-Muhammad_Hamid-0f172a?style=for-the-badge&labelColor=334155)](#-hire-the-developer)

[![Next.js 16](https://img.shields.io/badge/Next.js%2016-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org)
[![React 19](https://img.shields.io/badge/React%2019-20232A?style=flat-square&logo=react&logoColor=61DAFB)](https://react.dev)
[![TypeScript 5](https://img.shields.io/badge/TypeScript%205-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white)](https://www.prisma.io)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind%20CSS%204-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-111111?style=flat-square)](https://ui.shadcn.com)
[![GitHub stars](https://img.shields.io/github/stars/hamids-ai-automations/voicepilot-ai?style=flat-square&logo=github&color=10b981)](https://github.com/hamids-ai-automations/voicepilot-ai/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/hamids-ai-automations/voicepilot-ai?style=flat-square&logo=github&color=334155)](https://github.com/hamids-ai-automations/voicepilot-ai/network/members)
[![GitHub issues](https://img.shields.io/github/issues/hamids-ai-automations/voicepilot-ai?style=flat-square&logo=github&color=f59e0b)](https://github.com/hamids-ai-automations/voicepilot-ai/issues)

<img src="docs/screenshots/banner.png" alt="VoicePilot AI banner showing AI voice agents, real-time lead scoring, campaign automation, call analytics, and RAG knowledge base" width="100%" />

**Open Source · Self-Hosted · MIT Licensed · Commercial-Ready SaaS Foundation**

[Features](#-features) · [Architecture](#-architecture) · [Use Cases](#-use-cases) · [Live Demo](#-try-the-live-ai-call) · [Screenshots](#-screenshots) · [Quick Start](#-quick-start) · [REST API](#-rest-api) · [FAQ](#-faq) · [Hire Me](#-hire-the-developer)

</div>

---

## What Is VoicePilot AI?

**VoicePilot AI** is an open-source, self-hosted **AI voice calling platform** and **lead intelligence CRM** built for engineering teams, agencies, and SaaS founders who want full control over automated outbound sales calls and 24/7 inbound reception.

Instead of stitching together separate dialers, call transcription tools, RAG pipelines, and CRM spreadsheets, VoicePilot AI delivers a unified full-stack codebase in **Next.js 16 (App Router)**, **TypeScript**, **Prisma**, and **Tailwind CSS 4**:

- **Human-Sounding AI Voice Agents** — Configure **natural** (LLM-driven), **flow-based** (structured branching), and **inbound** (24/7 receptionist) voice agents with custom prompts, personas, voices, and languages.
- **Real-Time Lead Intelligence Engine** — Every conversation turn is analyzed live to compute a **0–100 lead score**, **sentiment classification** (`positive`, `neutral`, `negative`), and **recommended next-best action**.
- **Automated Outbound Campaign Manager** — Import contacts via CSV, assign AI agents, schedule calling windows, and monitor live qualification rates with pause/resume controls.
- **RAG Knowledge Base** — Index PDFs, playbooks, pricing sheets, and FAQs into searchable document chunks so AI callers answer accurately without hallucinations.
- **Full-Stack Call Analytics & Transcripts** — Track 30-day call volume, connect rates, talk time, outcome breakdowns, agent leaderboards, and campaign ROI in one dashboard.
- **SaaS Billing & Credit Architecture** — Pre-built Starter, Growth, and Scale plan tiers, credit usage meters, and integration hooks ready for Stripe or Paystack.

> **Working full-stack application, not a static UI mockup:** Every view reads and writes to a real Prisma database, and the built-in **Live AI Call Simulator** runs real LLM + text-to-speech responses with an automatic zero-config fallback engine.

---

## Why Self-Host VoicePilot AI?

Teams looking for an **open-source alternative to closed AI voice calling SaaS platforms** choose VoicePilot AI when ownership, customization, and unit economics matter:

| Capability | VoicePilot AI (Self-Hosted) | Typical Closed Voice AI SaaS |
| --- | --- | --- |
| **Source Code & Data Ownership** | 100% yours under MIT License | Vendor-hosted black box |
| **LLM & TTS Provider Lock-In** | Provider-agnostic (`/api/demo-call`, `/api/voice`) | Fixed markup on bundled models |
| **Built-In CRM, Campaigns & RAG** | Included with Prisma schema & REST API | Often requires external Zapier/CRM glue |
| **White-Label & Commercial SaaS** | Rebrand, extend, and resell freely | Enterprise-only white-labeling |
| **Local Zero-Config Development** | SQLite + built-in fallback conversation engine | Requires paid API keys just to test |

---

## Features

| Module | Capabilities |
| --- | --- |
| **AI Agent Builder** | Create and manage `natural`, `flow`, and `inbound` agents with role, personality, system prompt, voice persona, language, temperature, and active/paused status controls. |
| **Campaign Automation** | Launch, schedule, pause, and resume outbound calling campaigns; track contact totals, completed calls, qualified leads, and campaign conversion rates. |
| **Contacts & Leads CRM** | AI-scored lead directory with lifecycle stages (`new`, `qualified`, `nurture`, `won`, `lost`), tags, acquisition sources, and last-contacted timestamps. |
| **Call Log & Transcripts** | Filterable inbound and outbound call history with duration, outcome, sentiment badge, AI summary, and full turn-by-turn transcript viewer. |
| **Knowledge Base (RAG)** | Document ingestion pipeline (`PDF`, `MD`, `TXT`, `URL`) tracking file sizes, chunk counts, and indexing status for grounded agent responses. |
| **Analytics Suite** | Interactive Recharts visualizations for 30-day call volume, leads per day, outcome distribution, sentiment mix, agent performance, and campaign ROI. |
| **Billing & Plans** | Database-driven Starter, Growth, and Scale subscription tiers with monthly/annual pricing, call credit meters, and upgrade flows. |
| **Settings & Integrations** | Workspace configuration, API key viewer, and integration toggles for Slack, HubSpot CRM, Google Calendar, Zapier, Webhooks, and Twilio. |
| **Live AI Call Simulator** | Interactive two-way AI sales call modal with Aria (AI Sales Qualifier), text-to-speech audio playback, and live lead scoring after every reply. |

---

## Architecture

VoicePilot AI cleanly separates the marketing/landing experience, interactive dashboard workspace, REST API layer, AI/voice adapters, and Prisma ORM data model:

```mermaid
flowchart LR
    User["Visitor / Operator Browser"] -->|"SSR Marketing Page & SPA Shell"| NextApp["Next.js 16 App Router"]
    NextApp -->|"REST JSON"| API["API Routes (/api/*)"]
    API -->|"Prisma ORM"| DB[("SQLite / PostgreSQL")]
    API -->|"POST /api/demo-call"| LLM["LLM Engine + Lead Scorer"]
    API -->|"POST /api/voice"| TTS["TTS Audio / Browser Speech Fallback"]
    API -->|"RAG Chunks"| KB["Knowledge Base Pipeline"]
    API -.->|"Production Extension"| Tel["Telephony Webhooks (Twilio / Plivo / Vonage)"]
```

---

## Use Cases

| Industry / Workflow | How VoicePilot AI Automates It |
| --- | --- |
| **B2B Outbound Sales & SDRs** | Run automated cold outreach campaigns that handle objections, qualify budget/timeline, score leads `0–100`, and book discovery calls. |
| **24/7 Inbound AI Receptionist** | Answer every incoming customer or patient call immediately, resolve FAQs from your Knowledge Base, and route urgent tickets to humans. |
| **Appointment Setting & Reminders** | Confirm, reschedule, and remind dental, medical, real estate, and service appointments across timezones to cut no-shows. |
| **Automated Payment Reminders** | Conduct polite, consistent accounts-receivable and invoice follow-up calls with instant escalation when billing disputes arise. |
| **NPS & CSAT Voice Surveys** | Capture higher completion rates with natural conversational feedback calls that extract structured sentiment and product insights. |
| **Customer Winback Outreach** | Re-engage churned subscribers with personalized renewal offers informed by CRM tags and account context. |

---

## Try the Live AI Call

Experience the real-time **AI voice qualification** and **lead scoring** loop locally in under two minutes:

1. Start the app locally (see [Quick Start](#-quick-start)).
2. Click **"Try a live AI call"** on the landing page (or **"Test call"** in the dashboard header).
3. Reply as a prospective customer — **Aria**, the AI Sales Qualifier, responds naturally turn by turn.
4. Click **listen** on any agent message to play synthesized speech audio (with automatic browser SpeechSynthesis fallback).
5. Watch the **Live Lead Intelligence** sidebar recompute the `0–100` lead score, sentiment badge, and next recommended sales action after every turn.

---

## Screenshots

<details open>
<summary><b>SEO-optimized marketing landing page</b> — hero, live call preview, features, use cases, pricing, and FAQ</summary>

<img src="docs/screenshots/landing.png" alt="VoicePilot AI landing page showing hero section, interactive call transcript preview, features grid, use cases, pricing tiers, and FAQ accordion" width="100%" />

</details>

<details open>
<summary><b>Dashboard overview</b> — 30-day call volume chart, KPI cards, and top AI-scored leads</summary>

<img src="docs/screenshots/dashboard.png" alt="VoicePilot AI analytics dashboard displaying total calls, qualified leads, active campaigns, talk time, and 30-day call volume chart" width="100%" />

</details>

<details open>
<summary><b>Mobile-responsive dashboard</b> — full workspace navigation across breakpoints</summary>

<img src="docs/screenshots/dashboard-mobile.png" alt="VoicePilot AI responsive mobile dashboard view" width="360" />

</details>

<details>
<summary><b>Nine included workspace views</b></summary>

- **Overview** (`#/overview`) — KPI metrics, 30-day trend charts, recent calls, hottest leads
- **AI Agents** (`#/agents`) — Agent builder, prompt editor, voice/language/model selection, active/paused toggle
- **Campaigns** (`#/campaigns`) — Outbound campaign creation, scheduling, launch/pause/resume controls
- **Contacts & Leads** (`#/contacts`) — Searchable CRM table with AI lead scores, status filters, and tags
- **Call Log** (`#/calls`) — Direction/outcome filters, AI call summaries, and full transcript modal
- **Knowledge Base** (`#/knowledge`) — Document ingestion tracker with chunk counts and indexing statuses
- **Analytics** (`#/analytics`) — Volume, outcome breakdown, sentiment distribution, agent & campaign ROI
- **Billing** (`#/billing`) — Credit meter, usage summary, and Starter/Growth/Scale subscription plans
- **Settings** (`#/settings`) — Workspace settings, REST API key snippet, and CRM/telephony integration toggles

</details>

---

## Quick Start

### Prerequisites

- **Node.js 20+** (or [Bun](https://bun.sh) 1.1+)
- **npm** or **bun**

### Local Installation

```bash
# 1. Clone the repository
git clone https://github.com/hamids-ai-automations/voicepilot-ai.git
cd voicepilot-ai

# 2. Install dependencies
npm install        # or: bun install

# 3. Configure environment variables
cp .env.example .env
# DATABASE_URL defaults to SQLite (file:./db/custom.db) — no external database required.
# Set NEXT_PUBLIC_SITE_URL when deploying to your own domain for canonical & Open Graph URLs.

# 4. Push the Prisma database schema
npm run db:push

# 5. Seed demo data (6 agents, 6 campaigns, 24 contacts, 64 calls, 30-day usage stats)
npm run db:seed

# 6. Start the development server
npm run dev        # or: bun run dev
```

Open **http://localhost:3000** to inspect the SSR marketing landing page, or click **Launch dashboard** to enter the workspace.

### Swapping LLM & Text-to-Speech Providers

The demo routes (`src/app/api/demo-call/route.ts` and `src/app/api/voice/route.ts`) work out of the box with zero external API keys via a built-in deterministic fallback engine and browser speech synthesis. When connecting OpenAI, Google Gemini, Anthropic, ElevenLabs, or Deepgram, keep the JSON response contract intact:

```ts
// POST /api/demo-call response contract
{
  reply: string,
  leadScore: number,      // 0–100
  sentiment: "positive" | "neutral" | "negative",
  nextStep: string
}
```

### Production Build & Deployment

```bash
npm run lint
npm run build
npm start
```

See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for **Vercel**, **Docker**, **VPS + Nginx/Caddy**, **PostgreSQL migration**, and **SEO domain configuration**.

---

## Tech Stack

| Layer | Technology | Purpose |
| --- | --- | --- |
| **Framework** | **Next.js 16 (App Router)** + **React 19** | Hybrid SSR landing page, metadata routes, and REST API endpoints |
| **Language** | **TypeScript 5** | End-to-end type safety across Prisma models, API handlers, and UI |
| **Styling & UI** | **Tailwind CSS 4** + **shadcn/ui** + **Lucide React** | Accessible Radix primitives, dark emerald theme, responsive layout |
| **Database** | **Prisma ORM** + **SQLite** (PostgreSQL-ready) | Zero-config local setup; switch provider in `prisma/schema.prisma` for scale |
| **Data Visualization** | **Recharts** | 30-day call analytics, outcome pie charts, and agent leaderboards |
| **State & Validation** | **TanStack Query**, **Zustand**, **React Hook Form**, **Zod** | Client state patterns, caching, and schema validation |
| **AI & Voice** | **LLM Chat Completions** + **TTS** + **Web Speech Fallback** | Interactive demo calling and real-time lead scoring |

---

## Project Structure

```text
voicepilot-ai/
├── prisma/
│   ├── schema.prisma              # Agent, Campaign, Contact, Call, KnowledgeDoc, Plan, UsageStat
│   └── seed.ts                    # Realistic dataset (6 agents, 6 campaigns, 24 contacts, 64 calls)
├── public/
│   ├── icon.png                   # App & Apple touch icon
│   ├── logo.svg                   # VoicePilot AI vector brand mark
│   └── og-image.png               # 1280×640 Open Graph & social preview image
├── src/
│   ├── app/
│   │   ├── layout.tsx             # Metadata, Open Graph, Twitter cards, JSON-LD (@graph + FAQPage)
│   │   ├── page.tsx               # SSR home entry rendering landing + workspace shell
│   │   ├── robots.ts              # Dynamic robots.txt with sitemap reference
│   │   ├── sitemap.ts             # Dynamic XML sitemap
│   │   ├── manifest.ts            # Web app manifest for installability & mobile metadata
│   │   ├── globals.css            # Tailwind CSS 4 theme tokens & custom scrollbars
│   │   └── api/                   # 11 REST API routes (agents, campaigns, contacts, calls, etc.)
│   ├── components/
│   │   ├── ui/                    # Reusable shadcn/ui component primitives
│   │   └── voicepilot/
│   │       ├── app.tsx            # Hash-router shell with dynamic document titles
│   │       ├── landing.tsx        # Semantic marketing landing page with SSR pricing & FAQ
│   │       ├── dashboard.tsx      # Workspace shell, sidebar nav, test-call launcher
│   │       ├── live-call.tsx      # Interactive AI call modal + live lead score panel
│   │       └── views/             # overview, agents, campaigns, contacts, calls,
│   │                              # knowledge, analytics, billing, settings
│   └── lib/
│       ├── db.ts                  # Prisma client singleton
│       ├── seo-data.ts            # Shared SEO metadata, FAQ dataset, and SSR default plans
│       ├── types.ts               # Shared TypeScript interfaces & developer metadata
│       └── utils.ts               # Utility helpers
├── docs/
│   ├── DEPLOYMENT.md              # Vercel, Docker, VPS, PostgreSQL & telephony setup guide
│   └── screenshots/               # README & social preview visual assets
└── .github/                       # CI workflow, issue templates, PR template, funding
```

---

## REST API

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/api` | Health check and API endpoint directory |
| `GET` | `/api/dashboard` | Aggregated workspace KPIs, 30-day series, recent calls, and top leads |
| `GET` / `POST` | `/api/agents` | List or create AI voice agents |
| `PATCH` / `DELETE` | `/api/agents/:id` | Update agent config/status or delete an agent |
| `GET` / `POST` | `/api/campaigns` | List or create outbound calling campaigns |
| `PATCH` / `DELETE` | `/api/campaigns/:id` | Launch, pause, schedule, or delete a campaign |
| `GET` / `POST` | `/api/contacts` | Filter contacts or add new leads |
| `PATCH` / `DELETE` | `/api/contacts/:id` | Update lead score/status or delete a contact |
| `GET` | `/api/calls` | Retrieve call log with agent, contact, and campaign relations |
| `GET` | `/api/calls/:id` | Retrieve single call record with full transcript |
| `GET` / `POST` | `/api/knowledge` | List or upload Knowledge Base documents |
| `DELETE` | `/api/knowledge/:id` | Remove a Knowledge Base document |
| `GET` | `/api/analytics` | Call trends, outcome & sentiment breakdowns, and ROI metrics |
| `GET` | `/api/plans` | List subscription plans |
| `POST` | `/api/demo-call` | Run one AI voice conversation turn with live lead score & sentiment |
| `POST` | `/api/voice` | Synthesize WAV speech audio for agent replies |

---

## FAQ

<details>
<summary><b>Is VoicePilot AI free for commercial and white-label SaaS use?</b></summary>

Yes. VoicePilot AI is distributed under the **MIT License**. You can self-host it for internal operations, customize the branding and Prisma schema, or use it as the foundation for a commercial SaaS product.

</details>

<details>
<summary><b>Can I connect OpenAI, Google Gemini, Anthropic, or ElevenLabs?</b></summary>

Yes. The LLM turn handler (`src/app/api/demo-call/route.ts`) and text-to-speech handler (`src/app/api/voice/route.ts`) are isolated behind clean adapters. Swap in any chat completion or voice synthesis SDK while keeping the dashboard and lead intelligence panel unchanged.

</details>

<details>
<summary><b>How do I connect real phone numbers (Twilio, Plivo, or Vonage)?</b></summary>

Add a telephony webhook route that bridges inbound/outbound audio streams (such as Twilio Media Streams) to your LLM and TTS adapter, then persist call records, transcripts, and lead scores through the existing Prisma models. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for details.

</details>

<details>
<summary><b>Can I migrate from SQLite to PostgreSQL or MySQL?</b></summary>

Yes. Update the `provider` field in `prisma/schema.prisma` from `"sqlite"` to `"postgresql"` (or `"mysql"`), set `DATABASE_URL` in `.env`, and run `npm run db:push`.

</details>

---

## Roadmap

- [x] Natural, flow-based, and inbound AI voice agent builder
- [x] Real-time `0–100` lead scoring and sentiment analysis in live calls
- [x] Outbound campaign engine with launch, pause, and resume controls
- [x] Contacts & Leads CRM with qualification stages and tags
- [x] Full call log with AI summaries and transcript viewer
- [x] RAG-ready Knowledge Base ingestion pipeline
- [x] 30-day analytics dashboard + credit-based billing tiers
- [x] Dynamic Next.js SEO metadata, XML sitemap, robots.txt, and JSON-LD `@graph`
- [ ] Multi-user authentication & RBAC (NextAuth.js dependency included)
- [ ] Built-in Twilio, Plivo, and Vonage telephony connectors
- [ ] Visual drag-and-drop conversational flow editor
- [ ] Stripe & Paystack self-serve checkout webhooks
- [ ] Real-time outbound webhook event streaming

**Pull requests are welcome!** Check [CONTRIBUTING.md](CONTRIBUTING.md) and the [open issues](https://github.com/hamids-ai-automations/voicepilot-ai/issues) to get started.

---

## Hire the Developer

**VoicePilot AI** was architected and built by **Muhammad Hamid** — an AI Automation & Full-Stack Engineer specializing in autonomous voice agents, MCP servers, LLM automation, and production Next.js SaaS platforms.

Available for:

- Custom AI voice calling agent deployments (inbound reception & outbound sales)
- White-label AI SaaS development (Next.js, TypeScript, Prisma, Tailwind CSS)
- Telephony & CRM integrations (Twilio, Plivo, Vonage, HubSpot, Slack, Webhooks)
- Startup MVPs and end-to-end business workflow automation

- **WhatsApp (fastest response):** [+92 316 7417135](https://wa.me/923167417135)
- **Portfolio:** [marvis.web.app](https://marvis.web.app/)
- **GitHub:** [@hamids-ai-automations](https://github.com/hamids-ai-automations)

---

## Community & Security

- [Contributing Guide](CONTRIBUTING.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Security Policy](SECURITY.md)
- [Deployment Guide](docs/DEPLOYMENT.md)

## License

Distributed under the **MIT License** — free for personal and commercial use. See [LICENSE](LICENSE) for full terms.

---

<div align="center">

**If VoicePilot AI helps your team or project, please give it a star ⭐**

**VoicePilot AI** · Built by [Muhammad Hamid](https://github.com/hamids-ai-automations) · [Portfolio](https://marvis.web.app/) · [WhatsApp](https://wa.me/923167417135)

</div>
