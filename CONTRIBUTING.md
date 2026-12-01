# Contributing to VoicePilot AI

Thanks for your interest in making VoicePilot AI better! Contributions of all sizes are welcome.

## Ways to contribute

- **Report bugs** — open an issue with reproduction steps
- **Suggest features** — check the roadmap in the README first
- **Improve docs** — typos, clearer setup guides, more examples
- **Submit pull requests** — bug fixes, new features, UI polish

## Getting set up

```bash
git clone https://github.com/your-username/voicepilot-ai.git
cd voicepilot-ai
npm install
cp .env.example .env
npm run db:push
npm run db:seed
npm run dev
```

## Before submitting a PR

1. Create a feature branch: `git checkout -b feature/amazing-feature`
2. Keep changes focused — one PR per feature or fix
3. Make sure lint passes: `npm run lint`
4. Keep the existing code style (TypeScript strict, Tailwind utilities, shadcn/ui components)
5. Update the README if your change affects setup or features

## Commit messages

Use short, imperative summaries:

- `Add webhook event streaming to campaign engine`
- `Fix lead score overflow on contacts view`

## Reporting bugs

Include: what you expected, what happened, steps to reproduce, and your Node version/OS. Screenshots help.

## Questions / commercial work

Contact the maintainer, **Muhammad Hamid**, on WhatsApp: [+92 316 7417135](https://wa.me/923167417135)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
