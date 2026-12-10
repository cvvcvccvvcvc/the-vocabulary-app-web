# The Vocabulary App

Save words you want to remember and review them with flashcards. The app shows
the cards that are due first, then lets you keep practicing. Use the same Telegram
account to see your words and progress in the Mini App and on the web.

[Open in Telegram](https://t.me/thevocabularyappbot)

## Run locally

Use Node.js 24 and the pnpm version listed in [`package.json`](package.json).
If pnpm is unavailable, run `corepack enable` first.

```bash
pnpm install
pnpm dev
```

Run `pnpm dev:client` in a second terminal. Open [the local app](http://127.0.0.1:5173)
and choose **Open local development profile**.

## Project guides

[Product](docs/product.md) · [Architecture](docs/architecture.md) ·
[Testing](docs/testing.md) · [Deployment](docs/deployment.md)
