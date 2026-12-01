# Deployment Guide — VoicePilot AI

VoicePilot AI is a standard Next.js 16 application and deploys anywhere Next.js runs.

## Vercel (recommended, 2 minutes)

1. Push the repository to GitHub.
2. Import the project at [vercel.com/new](https://vercel.com/new).
3. Set the environment variable `DATABASE_URL` (Vercel Postgres, Neon, Turso, or any Postgres provider — update `provider = "postgresql"` and the `DATABASE_URL` in `prisma/schema.prisma` for production).
4. Deploy. Then run `npx prisma db push` against the production database once.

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

## Self-hosted (VPS)

```bash
npm ci
npm run build
DATABASE_URL=file:./db/custom.db npm run db:push
npm run db:seed   # optional demo data
npm start          # serves on port 3000 — put Nginx/Caddy in front for TLS
```

## Going to production with real calls

The demo call (`src/app/api/demo-call`) and voice (`src/app/api/voice`) routes use the built-in AI pipeline in the demo environment. To wire up real telephony:

1. Replace the `demo-call` provider with your LLM/voice provider (the JSON contract `reply / leadScore / sentiment / nextStep` stays the same).
2. Replace the `voice` route with your TTS provider.
3. Add a telephony provider (Twilio, Plivo, Vonage) and point its webhook at a new API route that feeds audio in and out.

## Database

The app ships with SQLite for zero-config local runs. For production, switch the Prisma provider to `postgresql` (or `mysql`) and update `DATABASE_URL`.

## Support

Deployment help and custom setups: **Muhammad Hamid** — WhatsApp [+92 316 7417135](https://wa.me/923167417135)
