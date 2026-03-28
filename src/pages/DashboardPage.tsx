import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { ProjectCard } from "../components/ProjectCard";

export function DashboardPage() {
  const projects = useQuery(api.projects.list);

  if (projects === undefined) {
    return <p className="text-slate-500">Loading projects…</p>;
  }

  if (projects.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
        <h1 className="font-display text-2xl font-semibold text-slate-900">No projects yet</h1>
        <p className="mt-2 text-slate-600">Be the first to create one and invite collaborators.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-bold text-slate-900">Projects</h1>
        <p className="mt-1 text-slate-600">Browse open teams and join projects that match your skills.</p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard
            key={p._id}
            project={{
              _id: p._id,
              title: p.title,
              description: p.description,
              requiredSkills: p.requiredSkills,
              memberCount: p.memberCount,
              creator: p.creator
                ? { name: p.creator.name, university: p.creator.university }
                : null,
            }}
          />
        ))}
      </div>
    </div>
  );
}
