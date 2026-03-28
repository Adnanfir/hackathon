import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

export function ProjectDetailPage() {
  const { id: routeId } = useParams<{ id: string }>();

  // Hooks must run every render — use "skip" when there is no id (invalid URL).
  const data = useQuery(
    api.projects.get,
    routeId ? { projectId: routeId as Id<"projects"> } : "skip"
  );
  const me = useQuery(api.users.current);
  const join = useMutation(api.projects.join);
  const [joinMessage, setJoinMessage] = useState<string | null>(null);
  const [joining, setJoining] = useState(false);

  if (!routeId) {
    return <p className="text-red-600">Invalid project link.</p>;
  }

  if (data === undefined || me === undefined) {
    return <p className="text-slate-500">Loading…</p>;
  }

  if (data === null) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
        <p className="text-slate-600">This project no longer exists.</p>
        <Link to="/dashboard" className="mt-4 inline-block font-semibold text-brand-600">
          ← Back to dashboard
        </Link>
      </div>
    );
  }

  const { project, creator, members, membershipIds } = data;
  const isMember = me ? membershipIds.includes(me._id) : false;

  async function handleJoin() {
    setJoinMessage(null);
    setJoining(true);
    try {
      // Narrow inside the handler so `join` always receives a definite Id (CI / strict TS).
      if (!routeId) return;
      const projectId: Id<"projects"> = routeId as Id<"projects">;
      const result = await join({ projectId });
      if (result.joined) setJoinMessage("You joined this project.");
      else if (result.reason === "already_member") {
        setJoinMessage("You are already on this team.");
      }
    } catch (e) {
      setJoinMessage(e instanceof Error ? e.message : "Could not join");
    } finally {
      setJoining(false);
    }
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link to="/dashboard" className="text-sm font-medium text-brand-600 hover:text-brand-700">
            ← All projects
          </Link>
          <h1 className="font-display mt-2 text-3xl font-bold text-slate-900">{project.title}</h1>
          <p className="mt-2 max-w-3xl text-slate-600">{project.description}</p>
        </div>
        {me && (
          <button
            type="button"
            onClick={() => void handleJoin()}
            disabled={joining || isMember}
            className="shrink-0 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isMember ? "You’re on the team" : joining ? "Joining…" : "Join project"}
          </button>
        )}
      </div>

      {joinMessage && (
        <p className="rounded-lg bg-brand-50 px-4 py-2 text-sm text-brand-900">{joinMessage}</p>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-slate-900">Team</h2>
          <ul className="mt-4 divide-y divide-slate-100">
            {members.map((m) => (
              <li key={m._id} className="flex flex-wrap items-center justify-between gap-2 py-3">
                <div>
                  <p className="font-medium text-slate-900">{m.name}</p>
                  <p className="text-sm text-slate-500">
                    {m.university || "University not set"} · {m.email}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {m.skills.slice(0, 4).map((s) => (
                    <span
                      key={s}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-xs text-slate-700"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-semibold text-slate-900">Creator</h2>
            <p className="mt-2 font-medium text-slate-800">{creator?.name ?? "—"}</p>
            <p className="text-sm text-slate-500">{creator?.university || "—"}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-semibold text-slate-900">Required skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.requiredSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-lg bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-800"
                >
                  {s}
                </span>
              ))}
              {project.requiredSkills.length === 0 && (
                <span className="text-sm text-slate-500">None listed</span>
              )}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="font-display text-lg font-semibold text-slate-900">Roles needed</h2>
            <ul className="mt-3 list-inside list-disc text-sm text-slate-600">
              {project.rolesNeeded.map((r) => (
                <li key={r}>{r}</li>
              ))}
              {project.rolesNeeded.length === 0 && <li className="list-none">None listed</li>}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
