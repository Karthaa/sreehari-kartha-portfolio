import type { Project } from "@/content/projects";

export function ProjectLinks({ project }: { project: Project }) {
  const notes = [!project.live && project.noLiveNote, !project.source && project.noSourceNote].filter(Boolean);
  return (
    <div className="space-y-4">
      {project.live || project.source ? (
        <div className="flex flex-wrap gap-3">
          {project.live ? (
            <a href={project.live.href} target="_blank" rel="noreferrer" className="btn">
              {project.live.label}
              {project.live.note ? <span className="max-sm:sr-only">&nbsp;({project.live.note.toLowerCase()})</span> : null}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
          {project.source ? (
            <a href={project.source.href} target="_blank" rel="noreferrer" className="btn btn-line">
              {project.source.label}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      ) : null}
      {notes.map((n) => (
        <p key={n as string}>{n}</p>
      ))}
    </div>
  );
}
