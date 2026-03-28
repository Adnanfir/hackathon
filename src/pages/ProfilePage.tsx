import { useMutation, useQuery } from "convex/react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { api } from "../../convex/_generated/api";

function parseSkills(raw: string): string[] {
  return raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ProfilePage() {
  const user = useQuery(api.users.current);
  const update = useMutation(api.users.updateProfile);
  const [skillsRaw, setSkillsRaw] = useState("");
  const [university, setUniversity] = useState("");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    setSkillsRaw(user.skills.join(", "));
    setUniversity(user.university);
  }, [user]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaved(false);
    try {
      await update({
        skills: parseSkills(skillsRaw),
        university: university.trim(),
      });
      setSaved(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not save");
    }
  }

  if (user === undefined) {
    return <p className="text-slate-500">Loading profile…</p>;
  }

  if (user === null) {
    return (
      <p className="text-slate-600">
        Finish signing in — we’re syncing your account to the database.
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900">Your profile</h1>
        <p className="mt-1 text-slate-600">
          {user.name} · {user.email}
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">University</span>
          <input
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 outline-none ring-brand-500 focus:ring-2"
            value={university}
            onChange={(e) => setUniversity(e.target.value)}
            placeholder="e.g. State University"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Skills</span>
          <textarea
            rows={3}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 outline-none ring-brand-500 focus:ring-2"
            value={skillsRaw}
            onChange={(e) => setSkillsRaw(e.target.value)}
            placeholder="TypeScript, Figma, public speaking…"
          />
        </label>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}
        {saved && (
          <p className="rounded-lg bg-emerald-50 px-3 py-2 text-sm text-emerald-800">
            Profile saved.
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow hover:bg-brand-700"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}
