# Contributing to VoicePilot AI

Thanks for helping improve **VoicePilot AI**! Contributions of all sizes — from documentation and SEO improvements to new telephony connectors and UI enhancements — are welcome.

## Ways to contribute

- **Report bugs** — open a [bug report](https://github.com/hamids-ai-automations/voicepilot-ai/issues/new?template=bug_report.md) with reproduction steps
- **Suggest features** — check the roadmap in [README.md](README.md) and open a [feature request](https://github.com/hamids-ai-automations/voicepilot-ai/issues/new?template=feature_request.md)
- **Improve documentation** — clarify setup steps, deployment recipes, or API examples
- **Submit pull requests** — bug fixes, integrations, accessibility improvements, or new features

## Local setup

```bash
git clone https://github.com/hamids-ai-automations/voicepilot-ai.git
cd voicepilot-ai
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

## Pull request checklist

1. Create a feature branch: `git checkout -b feat/your-feature`
2. Keep changes focused — one logical change per PR
3. Ensure linting and production builds pass: `npm run lint && npm run build`
4. Match the existing stack conventions (TypeScript strict, Tailwind CSS, shadcn/ui, Prisma)
5. Update [README.md](README.md) or [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) when behavior or configuration changes

## Commit message style

Use clear, imperative summaries:

- `Add Twilio webhook adapter for outbound calls`
- `Fix lead score calculation on empty transcript`

## Community & security

- Please follow our [Code of Conduct](CODE_OF_CONDUCT.md).
- For security issues, see [SECURITY.md](SECURITY.md) instead of opening a public issue.

## Questions & commercial support

Contact the maintainer, **Muhammad Hamid**, via [WhatsApp (+92 316 7417135)](https://wa.me/923167417135) or [GitHub](https://github.com/hamids-ai-automations).

## License

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
