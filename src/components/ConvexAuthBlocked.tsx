/**
 * Shown when Clerk says the user is signed in but Convex never validated a JWT.
 * Almost always means `CLERK_JWT_ISSUER_DOMAIN` is missing/wrong on the Convex deployment
 * or Clerk’s Convex integration / JWT template is not set up.
 */
export function ConvexAuthBlocked() {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-amber-200 bg-amber-50 p-8 text-amber-950 shadow-sm">
      <h1 className="font-display text-xl font-bold">Convex doesn’t see your login yet</h1>
      <p className="mt-3 text-sm leading-relaxed text-amber-900/90">
        You’re signed in with Clerk, but Convex can’t validate your session. Until this is fixed,
        creating projects and other server actions will fail with &quot;Not authenticated&quot;.
      </p>
      <ol className="mt-5 list-decimal space-y-2 pl-5 text-sm text-amber-900/90">
        <li>
          In{" "}
          <a
            className="font-medium underline"
            href="https://dashboard.clerk.com/last-active?path=api-keys"
            target="_blank"
            rel="noreferrer"
          >
            Clerk → API keys
          </a>
          , copy your <strong>Frontend API URL</strong> (looks like{" "}
          <code className="rounded bg-amber-100/80 px-1">https://….clerk.accounts.dev</code>).
        </li>
        <li>
          In{" "}
          <a
            className="font-medium underline"
            href="https://dashboard.convex.dev/"
            target="_blank"
            rel="noreferrer"
          >
            Convex Dashboard
          </a>{" "}
          → your <strong>dev</strong> deployment → Settings → Environment variables, set{" "}
          <code className="rounded bg-amber-100/80 px-1">CLERK_JWT_ISSUER_DOMAIN</code> to that
          URL (no trailing slash).
        </li>
        <li>
          Run <code className="rounded bg-amber-100/80 px-1">npx convex dev</code> again (or deploy)
          so <code className="rounded bg-amber-100/80 px-1">auth.config.ts</code> syncs.
        </li>
        <li>
          Enable Clerk’s{" "}
          <a
            className="font-medium underline"
            href="https://dashboard.clerk.com/apps/setup/convex"
            target="_blank"
            rel="noreferrer"
          >
            Convex integration
          </a>{" "}
          (JWT template <code className="rounded bg-amber-100/80 px-1">convex</code>), then sign out
          and sign back in.
        </li>
      </ol>
      <p className="mt-6 text-xs text-amber-800/80">
        Docs:{" "}
        <a
          className="underline"
          href="https://docs.convex.dev/auth/clerk"
          target="_blank"
          rel="noreferrer"
        >
          Convex + Clerk
        </a>
      </p>
    </div>
  );
}
