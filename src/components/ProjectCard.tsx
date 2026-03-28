import { Link } from "react-router-dom";

export type ProjectCardProject = {
  _id: string;
  title: string;
  description: string;
  requiredSkills: string[];
  memberCount: number;
  creator: { name: string; university: string } | null;
};

export function ProjectCard({ project }: { project: ProjectCardProject }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-brand-200 hover:shadow-md">
      <div className="mb-3 flex items-start justify-between gap-2">
        <h3 className="font-display text-lg font-semibold text-slate-900">{project.title}</h3>
        <span className="shrink-0 rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-800">
          {project.memberCount} {project.memberCount === 1 ? "member" : "members"}
        </span>
      </div>
      <p className="mb-4 line-clamp-2 flex-1 text-sm text-slate-600">{project.description}</p>
      <div className="mb-4 flex flex-wrap gap-1.5">
        {project.requiredSkills.slice(0, 5).map((s) => (
          <span
            key={s}
            className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700"
          >
            {s}
          </span>
        ))}
        {project.requiredSkills.length > 5 && (
          <span className="text-xs text-slate-400">+{project.requiredSkills.length - 5}</span>
        )}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">
          {project.creator ? (
            <>
              By <span className="font-medium text-slate-700">{project.creator.name}</span>
              {project.creator.university ? ` · ${project.creator.university}` : null}
            </>
          ) : (
            "Unknown creator"
          )}
        </p>
        <Link
          to={`/projects/${project._id}`}
          className="text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          View →
        </Link>
      </div>
    </article>
  );
}
