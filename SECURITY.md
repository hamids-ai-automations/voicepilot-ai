# Security Policy

## Supported Versions

Security updates are applied to the latest commit on the `main` branch of **VoicePilot AI**.

## Reporting a Vulnerability

If you discover a security vulnerability in VoicePilot AI (such as authentication bypass, SQL/Prisma injection, exposed credentials, or XSS), please **do not** disclose it in a public GitHub issue.

Instead, report it privately to the maintainer:

- **Maintainer:** Muhammad Hamid ([@hamids-ai-automations](https://github.com/hamids-ai-automations))
- **Direct contact:** [WhatsApp +92 316 7417135](https://wa.me/923167417135) or via private security advisory on GitHub

Please include:

1. A description of the vulnerability and affected files or endpoints
2. Step-by-step instructions to reproduce the issue
3. Potential impact and any suggested remediation

We will acknowledge receipt promptly and work with you to validate and patch confirmed issues before public disclosure.

## Production Hardening Checklist

When self-hosting VoicePilot AI in production:

- Never commit `.env` files, database files (`*.db`), or provider API keys to Git.
- Protect dashboard and administrative API routes behind NextAuth.js or upstream authentication before exposing to the public internet.
- Set `NEXT_PUBLIC_SITE_URL` to your exact HTTPS production domain.
- Enforce TLS/HTTPS and rate limiting on `/api/demo-call` and `/api/voice` at your reverse proxy or edge provider.
