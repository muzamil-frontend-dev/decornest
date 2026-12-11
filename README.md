# DecorNest

An online furniture store built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **shadcn/ui** and **Supabase** (Postgres + Auth).

Customers can browse and filter products, view product details and reviews, keep a cart and wishlist, sign up / sign in, check out, and see their order history.

---

## Contents

- [Quick start](#quick-start)
- [Environment variables](#environment-variables)
- [Database setup](#database-setup)
- [Scripts](#scripts)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Security rules for contributors](#security-rules-for-contributors)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)
- [Known gaps and ideas](#known-gaps-and-ideas)

---

## Quick start

**Prerequisites:** Node.js **22 or later** (supabase-js warns on Node 20 and below) and a [Supabase](https://supabase.com) project.

```bash
git clone https://github.com/muzamil-frontend-dev/decornest.git
cd decornest
npm install
cp .env.example .env        # then fill in the values, see below
```

1. Fill in `.env` ([Environment variables](#environment-variables)).
2. Create the tables ([Database setup](#database-setup)).
3. Start the app and seed sample data:

```bash
npm run dev
# in another terminal, or open it in the browser:
curl http://localhost:3000/seed
```

Open http://localhost:3000.

---

## Environment variables

Real values go **only in `.env`**, which is git-ignored. `.env.example` is committed and must contain **key names with empty values only**: Next.js never reads it.

| Variable | Used by | Where to find it |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | browser + server | Supabase → Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | browser + server (logged-in user, RLS applies) | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | server only: data reads, server actions, `/seed` | Supabase → Project Settings → API |

These three are all the app needs. The other keys in `.env.example` (`POSTGRES_*`, `SUPABASE_JWT_SECRET`, etc.) are not read by the code; they are there for direct database access if you need it.

> `SUPABASE_SERVICE_ROLE_KEY` bypasses all row-level security. Never prefix it with `NEXT_PUBLIC_`, never import it into a client component, and never commit it.

---

## Database setup

All SQL lives in `supabase/`.

### 1. Create the schema

In the Supabase dashboard → **SQL Editor** → New query, paste and run the whole of [`supabase/schema.sql`](supabase/schema.sql). It creates:

| Table | Purpose |
|---|---|
| `categories` | Product types (Sofas, Chairs, …) |
| `spaces` | Rooms (Living Room, Bedroom, …) |
| `products` | Catalog; linked to a category and optionally a space |
| `reviews` | One review per user per product (`UNIQUE(product_id, user_id)`) |
| `wishlist_items` | Saved products for logged-in users |
| `orders`, `order_items` | Placed orders and their lines |
| `cart_items` | Defined but **not used yet** (the cart lives in the browser) |
| `newsletter_subscribers` | Newsletter emails (unique) |

It also enables row-level security (RLS) with policies (public read for catalog and reviews; users can only see their own wishlist and orders), an `updated_at` trigger, and the `update_product_rating(product_id_param UUID)` function used after a review is submitted. You don't need to add that function separately.

### 2. Seed sample data

With the dev server running, open http://localhost:3000/seed. It upserts by `slug`, so it is safe to run repeatedly, and returns:

```json
{ "message": "Database seeded successfully!", "results": { "categories": "6 categories seeded", "spaces": "6 spaces seeded", "products": "15 products seeded" } }
```

The data comes from [`app/lib/placeholder-data.ts`](app/lib/placeholder-data.ts). [`supabase/seed-data.sql`](supabase/seed-data.sql) is an SQL alternative you can paste into the SQL Editor instead.

### 3. Auth settings (development)

In Supabase → Authentication → Providers → Email, you can turn off **Confirm email** so new test accounts can sign in immediately.

### Resetting the database

```sql
DROP TABLE IF EXISTS newsletter_subscribers, reviews, order_items, orders,
  wishlist_items, cart_items, products, spaces, categories CASCADE;
DROP FUNCTION IF EXISTS update_product_rating, update_updated_at_column CASCADE;
```

Then run `schema.sql` again and re-seed.

---

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Dev server on http://localhost:3000 (Turbopack) |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint 9 with `eslint-config-next` (`eslint.config.mjs`) |
| `npx tsc --noEmit` | Type-check only |

There is no automated test suite yet.

---

## Project structure

```
app/
├── layout.tsx              Root layout: Auth → Wishlist → Cart providers, Header, Footer
├── page.tsx                Home: hero, promo, featured, categories, shop by room, newsletter
├── products/
│   ├── page.tsx            Listing; filters come from URL search params
│   └── [slug]/page.tsx     Product detail (404 via notFound() if the slug doesn't exist)
├── checkout/               Checkout (client) + success page
├── account/page.tsx        Order history (server component, reads session cookie)
├── wishlist/, blog/, contact/
├── seed/route.ts           GET /seed: seeds the database
├── error.tsx, loading.tsx, not-found.tsx   (plus per-route versions under products/)
├── lib/
│   ├── data.ts             Server-side reads (fetchProducts, fetchProductBySlug, …)
│   ├── actions.ts          Server actions (submitReview, createOrder, subscribeToNewsletter)
│   ├── definitions.ts      Entity types (Product, Order, …): single source of truth
│   └── placeholder-data.ts Seed data
└── ui/                     Page sections and feature components (Header, ProductGrid, CartSidebar, …)

components/ui/              shadcn/ui primitives (button, dialog, popover, carousel, …)

lib/
├── supabase.ts             Browser Supabase client (cookie-based session via @supabase/ssr)
├── supabase-server.ts      Server clients: createSupabaseServerClient, getCurrentUser, createSupabaseAdminClient
├── types.ts                Database type; re-exports everything from app/lib/definitions.ts
├── checkout.ts             ShippingAddress type, PAYMENT_METHODS, calculateTotals
├── store/                  React Context stores: authStore, cartStore, wishlistStore
└── utils.ts                cn() class-name helper

proxy.ts                    Next 16 proxy (formerly middleware): refreshes the Supabase session cookie
supabase/                   schema.sql, seed-data.sql
public/products/            Product images
```

Path alias: `@/` points to the repo root (`@/app/...`, `@/lib/...`, `@/components/...`).

---

## Architecture

### Server and client components

Components are **server components by default**. Add `"use client"` only where you need state, effects or browser APIs. The common pattern is: a server component fetches data and passes it as props to a small client component that handles interaction.

```tsx
// app/ui/FeaturedProducts.tsx (server)
const products = await fetchFeaturedProducts();
return <FeaturedProductsClient products={products} />;   // client: carousel + add to cart
```

Data-backed pages export `dynamic = 'force-dynamic'` so they render per request.

### Reading data: `app/lib/data.ts`

All server-side reads live here and are called directly from server components. It uses the service-role client and is marked `server-only`, so importing it from a client component fails the build. Functions throw on database errors (caught by the nearest `error.tsx`). `fetchProductBySlug` returns `null` when the product doesn't exist so the page can call `notFound()`.

Next 16 passes `params` and `searchParams` to pages as **Promises**, so always `await` them.

### Writing data: `app/lib/actions.ts`

All mutations are server actions (`'use server'`) that take `FormData` and return `{ success, message }` (or `orderId`). Rules every action follows:

- **Identify the user with `getCurrentUser()`** from `lib/supabase-server.ts`, which reads the session cookie. Never accept a `userId` from the form.
- **Never trust prices or totals from the browser.** `createOrder` receives only `{ productId, quantity }[]`, the address and the payment method; it loads prices and stock from the database and computes the total with `calculateTotals()`.
- Validate input (rating 1–5, payment method in `PAYMENT_METHODS`, email format, …).
- Call `revalidatePath()` for pages whose data changed (product pages are keyed by **slug**).

### Authentication

Supabase Auth with email and password, using `@supabase/ssr` so the session is stored in **cookies**, not localStorage. That lets server components and server actions see who is logged in.

- Browser: `lib/supabase.ts` + `useAuth()` from `lib/store/authStore.tsx`. On sign-in / sign-out it calls `router.refresh()` so server-rendered pages update.
- Server: `getCurrentUser()` (verified with Supabase, safe for authorization decisions).
- `proxy.ts` refreshes an expiring session on each request.

### Client state

| Store | Storage | Notes |
|---|---|---|
| Cart (`cartStore`) | localStorage only | Quantity capped at `stock_quantity`; prices are re-checked on the server at checkout |
| Wishlist (`wishlistStore`) | localStorage when logged out, `wishlist_items` table when logged in | Writes go through the browser client, protected by RLS |
| Auth (`authStore`) | Supabase session cookie | Exposes `user`, `signIn`, `signUp`, `signOut` |

### Checkout totals

`calculateTotals()` in `lib/checkout.ts` is shared by the checkout page (display) and `createOrder` (amount stored): 10% tax, free shipping from $299, otherwise $29.99. Change it in one place.

### UI

Tailwind CSS with shadcn/ui (Radix) components in `components/ui/`; add new ones with `npx shadcn@latest add <component>` (config in `components.json`). Icons from Heroicons and Lucide. Global styles in `app/ui/global.css`, fonts in `app/ui/fonts.ts`.

---

## Security rules for contributors

1. Never commit `.env` or put real values in `.env.example`.
2. The service-role key is server-only: use it only via `lib/supabase-server.ts`, `app/lib/data.ts` and `app/lib/actions.ts`.
3. In server actions, get the user from `getCurrentUser()` and recompute anything involving money on the server.
4. When adding a table, enable RLS and add policies in `supabase/schema.sql`.

---

## Contributing

1. Branch from `main` (`feature/<short-name>` or `fix/<short-name>`).
2. Keep reads in `app/lib/data.ts`, writes in `app/lib/actions.ts`, and entity types in `app/lib/definitions.ts`.
3. Before opening a pull request, make sure these pass:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```
4. If you change the database, update `supabase/schema.sql` (and the seed data if needed) in the same pull request, and describe the SQL to run in the PR description.
5. Open a pull request against `main` with a short description of what changed and how you tested it.

---

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| `Missing NEXT_PUBLIC_SUPABASE_URL…` or `Missing SUPABASE_SERVICE_ROLE_KEY…` at startup | `.env` is missing or incomplete. Restart `npm run dev` after editing it. |
| "Failed to fetch …" errors and a Cloudflare **522** page in the dev server log | Supabase isn't responding (e.g. the project is paused or restarting after a key change). Check the project in the Supabase dashboard and retry in a minute. |
| `Could not find the table 'public.categories'` | `schema.sql` hasn't been run. |
| Seeding fails with a foreign-key error | Re-run `/seed`; it upserts categories and spaces before products. |
| Signed in but `/account` says "Sign In Required" | Sessions are cookie-based; sign out and in again (older sessions were stored in localStorage). |
| Sign-up works but sign-in fails | Email confirmation is on: confirm via the email, or disable it for development. |
| `Unable to acquire lock … .next/dev/lock` | Another `next dev` is already running for this folder; stop it first. |
| Build or dev fails after pulling | `rm -rf .next node_modules && npm install`. |

---

## Known gaps and ideas

- **Missing images:** seed data references `/categories/*.jpg` and `/spaces/*.jpg`, which aren't in `public/`.
- **Page metadata:** `metadata.ts` files under `products/`, `checkout/`, `wishlist/`, `blog/` and `contact/` are not exported from a page or layout, so Next.js ignores them (only `/account` and the root layout use theirs).
- **Lint backlog:** `npm run lint` reports about 28 existing problems (mostly unescaped quotes, `any`, and React 19 effect rules in the stores).
- **Not implemented yet:** real payment processing, order emails, guest checkout, server-side cart (`cart_items`), automated tests.
