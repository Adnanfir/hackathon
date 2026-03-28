import { useMutation } from "convex/react";
import type { FormEvent } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../convex/_generated/api";

/** Split comma/newline-separated input into trimmed skill tokens. */
function parseList(raw: string): string[] {
  return raw
    .split(/[,;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

export function CreateProjectPage() {
  const navigate = useNavigate();
  const create = useMutation(api.projects.create);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skillsRaw, setSkillsRaw] = useState("");
  const [rolesRaw, setRolesRaw] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const id = await create({
        title,
        description,
        requiredSkills: parseList(skillsRaw),
        rolesNeeded: parseList(rolesRaw),
      });
      navigate(`/projects/${id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create project");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900">Create a project</h1>
        <p className="mt-1 text-slate-600">
          Describe the work, list skills, and roles so others know how to help.
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Title</span>
          <input
            required
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 outline-none ring-brand-500 focus:ring-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Campus sustainability dashboard"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Description</span>
          <textarea
            required
            rows={5}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 outline-none ring-brand-500 focus:ring-2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What are you building? Timeline, stack, meeting cadence…"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Required skills</span>
          <textarea
            rows={2}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 outline-none ring-brand-500 focus:ring-2"
            value={skillsRaw}
            onChange={(e) => setSkillsRaw(e.target.value)}
            placeholder="React, UX research, Python (comma or newline separated)"
          />
        </label>

        <label className="block space-y-2">
          <span className="text-sm font-medium text-slate-700">Roles needed</span>
          <textarea
            rows={2}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-slate-900 outline-none ring-brand-500 focus:ring-2"
            value={rolesRaw}
            onChange={(e) => setRolesRaw(e.target.value)}
            placeholder="Frontend dev, PM, Designer…"
          />
        </label>

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white shadow hover:bg-brand-700 disabled:opacity-60"
        >
          {submitting ? "Creating…" : "Publish project"}
        </button>
      </form>
    </div>
  );
}
