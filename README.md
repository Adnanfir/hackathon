# CampusCollab — Student Collaboration Platform (MVP)

React + Tailwind frontend, Convex backend, Clerk authentication. Deploy the static app to Vercel and Convex to Convex Cloud.

## 1. Prerequisites

- Node.js 20+
- [Convex](https://www.convex.dev/) account
- [Clerk](https://clerk.com/) application

## 2. Install

```bash
npm install
```

## 3. Convex

```bash
npx convex dev
```

This creates the deployment, generates `convex/_generated` (you may replace the committed stubs), and watches functions.

### Clerk + Convex auth (required)

If you can sign in with Clerk but **creating a project** fails with **“Not authenticated”**, Convex is not validating Clerk JWTs.

1. In [Clerk → API keys](https://dashboard.clerk.com/last-active?path=api-keys), copy the **Frontend API URL** (full `https://…clerk.accounts.dev` URL).
2. In [Convex Dashboard](https://dashboard.convex.dev/) → select your **development** deployment → **Settings → Environment variables**, add:
   - `CLERK_JWT_ISSUER_DOMAIN` = that URL (no trailing slash).
3. Restart `npx convex dev` so `convex/auth.config.ts` syncs.
4. In [Clerk → Convex setup](https://dashboard.clerk.com/apps/setup/convex), turn on the Convex integration (JWT template **`convex`**).
5. **Sign out of Clerk completely and sign in again** so a fresh JWT is issued.

See [Convex + Clerk](https://docs.convex.dev/auth/clerk) and [Debugging authentication](https://docs.convex.dev/auth/debug).

## 4. Clerk

Copy **Publishable key** into `.env.local` as `VITE_CLERK_PUBLISHABLE_KEY`.

## 5. Local env

```bash
cp .env.example .env.local
```

Fill in `VITE_CONVEX_URL` (from `npx convex dev` output) and `VITE_CLERK_PUBLISHABLE_KEY`.

## 6. Run the app

```bash
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## 7. Vercel

1. Connect the repo and set build command `npm run build`, output directory `dist`.
2. Add environment variables: `VITE_CLERK_PUBLISHABLE_KEY`, `VITE_CONVEX_URL`.
3. In Clerk, add your Vercel URL to **Allowed origins** and **Redirect URLs**.

## Phase 2 (stubs in repo)

- `src/lib/phase2/chatStub.ts` — real-time chat via Convex.
- `src/lib/phase2/openaiStub.ts` — teammate suggestions; use a Convex **action** + `OPENAI_API_KEY` in the Convex dashboard (never in `VITE_*`).
- `src/lib/phase2/contributionsStub.ts` — portfolio contributions.

Comments in `convex/schema.ts` describe planned tables.
