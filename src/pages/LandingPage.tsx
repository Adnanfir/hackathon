import { SignedIn, SignedOut } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

export function LandingPage() {
  return (
    <div className="space-y-16">
      <section className="rounded-3xl bg-gradient-to-br from-brand-600 via-brand-600 to-sky-700 px-6 py-16 text-center text-white shadow-xl sm:px-12">
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-brand-100">
          Student collaboration
        </p>
        <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
          Build real projects with students across universities
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-brand-50">
          Create teams, list the skills you need, and ship portfolio-worthy work together — not
          just another group chat.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <SignedOut>
            <Link
              to="/sign-up"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow hover:bg-brand-50"
            >
              Get started
            </Link>
            <Link
              to="/sign-in"
              className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Sign in
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              to="/dashboard"
              className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow hover:bg-brand-50"
            >
              Go to dashboard
            </Link>
            <Link
              to="/projects/new"
              className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Start a project
            </Link>
          </SignedIn>
        </div>
      </section>

      <section className="grid gap-8 sm:grid-cols-3">
        {[
          {
            title: "Create & discover",
            body: "Post projects with clear roles and required skills so the right teammates find you.",
          },
          {
            title: "Join in one click",
            body: "Request to join without duplicate memberships — we keep rosters clean.",
          },
          {
            title: "Grow your profile",
            body: "Show your university and skills so collaborators know who you are.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="font-display text-lg font-semibold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
