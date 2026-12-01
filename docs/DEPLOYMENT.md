# Deployment & Production SEO Guide — VoicePilot AI

VoicePilot AI is a standard Next.js 16 application and deploys anywhere Node.js or Next.js runs.

## Environment Variables

Copy `.env.example` to `.env` (or configure environment variables in your hosting dashboard):

```env
DATABASE_URL=file:./db/custom.db
NEXT_PUBLIC_SITE_URL=https://your-production-domain.com
```

> Setting `NEXT_PUBLIC_SITE_URL` ensures canonical URLs, Open Graph tags, Twitter cards, `robots.txt`, and `sitemap.xml` all resolve to your exact production domain. On Vercel, `VERCEL_PROJECT_PRODUCTION_URL` / `VERCEL_URL` are also supported automatically as fallbacks.

## Vercel (recommended, 2 minutes)

1. Push your fork or repository to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Configure environment variables:
   - `DATABASE_URL`: PostgreSQL connection string (Vercel Postgres, Neon, Supabase, or Railway). Update `provider = "postgresql"` in `prisma/schema.prisma` for production.
   - `NEXT_PUBLIC_SITE_URL`: Your production `https://` URL.
4. Deploy, then run `npx prisma db push` (and optionally `npm run db:seed`) against your production database.

## Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
RUN npm ci && npx prisma generate && npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app ./
EXPOSE 3000
CMD ["npm", "start"]
```

## Self-Hosted (VPS)

```bash
npm ci
npm run build
DATABASE_URL=file:./db/custom.db npm run db:push
npm run db:seed   # optional demo data
npm start          # serves on port 3000 — terminate TLS with Nginx or Caddy
```

## Production SEO Verification

After deploying, verify these endpoints return HTTP `200` and reference your production domain:

- `/robots.txt` — search crawler rules and sitemap location
- `/sitemap.xml` — canonical URL index
- `/manifest.webmanifest` — PWA and mobile metadata
- `/og-image.png` — 1280×640 Open Graph preview card

## Connecting Real AI & Telephony Providers

The demo call (`src/app/api/demo-call/route.ts`) and voice (`src/app/api/voice/route.ts`) routes ship with zero-config fallbacks so local previews always work. To wire up production calling:

1. Replace the `demo-call` provider with OpenAI, Google Gemini, or Anthropic while preserving the `{ reply, leadScore, sentiment, nextStep }` contract.
2. Replace the `voice` route with ElevenLabs, Deepgram, OpenAI TTS, or Google Cloud TTS.
3. Add a telephony webhook route (Twilio, Plivo, or Vonage) to bridge live phone audio streams into your agent pipeline.

## Support

Custom deployments, white-label SaaS builds, and telephony integrations: **Muhammad Hamid** — [WhatsApp +92 316 7417135](https://wa.me/923167417135) · [GitHub](https://github.com/hamids-ai-automations)
