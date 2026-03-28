import type { AuthConfig } from "convex/server";

/**
 * Clerk JWT validation for Convex. `domain` must be your Clerk **Frontend API URL**
 * (e.g. `https://verb-noun-12.clerk.accounts.dev` from Clerk → API keys, or the Convex setup page).
 *
 * Set `CLERK_JWT_ISSUER_DOMAIN` on your Convex deployment (Dashboard → Settings → Environment Variables),
 * or in `.env.local` at the project root if you use the Convex CLI workflow that loads it.
 * Then run `npx convex dev` so this config syncs.
 *
 * Also enable Clerk’s Convex integration / JWT template so `getToken({ template: "convex" })` works.
 * @see https://docs.convex.dev/auth/clerk
 */
export default {
  providers: [
    {
      domain: process.env.CLERK_JWT_ISSUER_DOMAIN!,
      applicationID: "convex" as const,
    },
  ],
} satisfies AuthConfig;
