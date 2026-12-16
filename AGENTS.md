<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Pragvance.ai

Commands, from the repo root: `npm test`, `npm run typecheck`, `npm run build`. Unit tests live in `tests/*.test.ts`. Playwright specs live in `tests/e2e/`.

Checkout has two rails. New checkouts use Whop when `CHECKOUT_PROVIDER=whop`, or when that var is unset and the Whop env is set. `CHECKOUT_PROVIDER=stripe` sends new checkouts back to Stripe. Do not remove Stripe code, Stripe env vars, or the Stripe webhook routes. Never print or commit `PRAGVANCE_STRIPE_SECRET_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `WHOP_API_KEY`, or `WHOP_WEBHOOK_SECRET`. Plan ids live in `src/lib/billing/whop/catalog.ts`. The Whop webhook is `POST /api/webhooks/whop`.
