"use client";

import { useState } from "react";
import { getProject, projects, type ProjectSlug } from "@/content/projects";
import { skillGroups } from "@/content/skills";

/** The more projects a skill appears in, the heavier and wider it is set. */
const weight = [
  { fontWeight: 300, fontStretch: "75%" },
  { fontWeight: 500, fontStretch: "85%" },
  { fontWeight: 700, fontStretch: "100%" },
  { fontWeight: 800, fontStretch: "125%" },
];

export function Skills() {
  const [focus, setFocus] = useState<ProjectSlug | null>(null);
  return (
    <section id="skills" data-tone aria-labelledby="skills-title" className="tone relative py-20 lg:py-32" style={{ ["--bg" as string]: "#dce6e6" }}>
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <h2 id="skills-title" className="display text-[clamp(3.4rem,9vw,10rem)]">
            Toolkit
          </h2>
          <p className="max-w-[46ch] text-[1.2rem]">
            The heavier the word, the more of the projects above use it. The light ones come from coursework, certifications and smaller builds.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Highlight the skills used in one project">
          {projects.map(({ slug: k, title }) => (
            <button
              key={k}
              type="button"
              aria-pressed={focus === k}
              onClick={() => setFocus((f) => (f === k ? null : k))}
              className="min-h-11 border-2 border-[var(--fg)] px-4 pt-1 font-semibold transition-colors hover:bg-paper aria-pressed:bg-[var(--fg)] aria-pressed:text-[var(--bg)]"
            >
              {title}
            </button>
          ))}
        </div>

        <div className="mt-14 space-y-12">
          {skillGroups.map((g) => (
            <div key={g.title} className="grid gap-3 lg:grid-cols-[15rem_1fr] lg:gap-10">
              <h3 className="pt-2 text-[1.2rem] font-semibold leading-tight">{g.title}</h3>
              <ul className="flex flex-wrap items-baseline gap-x-[0.7em] gap-y-1 text-[clamp(1.7rem,3.5vw,3.6rem)] leading-[1.08]">
                {g.items.map((s) => {
                  const off = focus && !s.evidence?.includes(focus);
                  return (
                    <li
                      key={s.name}
                      style={weight[Math.min(3, s.evidence?.length ?? 0)]}
                      className={`transition-[color,opacity] duration-300 ${off ? "opacity-20" : focus ? "text-[var(--pop)]" : ""}`}
                    >
                      {s.name}
                      {s.evidence?.length ? <span className="sr-only"> (used in {s.evidence.map((e) => getProject(e)?.title).join(", ")})</span> : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
