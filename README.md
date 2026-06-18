# The Cupping Room

A full-stack coffee shop website built around the ritual of cupping — not a generic product-grid storefront.

## Stack

- **Next.js 14** (App Router) + TypeScript
- **Tailwind CSS** — custom design tokens
- **Supabase** (Postgres) — menu items & orders
- **Stripe** — test-mode checkout

## Design

- **Ink** `#1C1512` · **Paper** `#E8E1CC` · **Steamed milk** `#F6F1E4`
- **Verdigris** `#5E7468` · **Stamp red** `#9C3B2E` · **Warm grey** `#6B6258`
- **Space Grotesk** (display) · **Source Serif 4** (body) · **IBM Plex Mono** (numerals/tickets)

## Getting started

```bash
cd the-cupping-room
npm install
cp .env.local.example .env.local
# Fill in Supabase + Stripe keys (optional — app works with fallback menu + demo checkout)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Design system preview

Visit `/design-system` to see color tokens, typography, buttons, menu rows, and the brew ticket component in isolation.

## Supabase setup

1. Create a project at [supabase.com](https://supabase.com)
2. Run `supabase/schema.sql` in the SQL editor
3. Add your project URL and keys to `.env.local`

Without Supabase, the app uses built-in fallback menu data.

## Stripe setup (test mode)

1. Get test keys from [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys)
2. Add `STRIPE_SECRET_KEY` and `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` to `.env.local`
3. For webhooks (optional): `stripe listen --forward-to localhost:3000/api/webhooks/stripe`

Without Stripe keys (or with placeholder values), checkout runs in **demo mode** and redirects to order confirmation.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, today's roast, specials |
| `/menu` | Ledger-style menu, filterable by category |
| `/item/[id]` | Item detail with customization |
| `/cart` | Brew ticket + pickup time + Stripe checkout |
| `/order/[id]` | Order confirmation |
| `/about` | Sourcing & roast philosophy |
| `/location` | Hours, contact, map |
| `/design-system` | Component library (Phase 1) |

## Test card (Stripe)

Use `4242 4242 4242 4242` with any future expiry and CVC.
