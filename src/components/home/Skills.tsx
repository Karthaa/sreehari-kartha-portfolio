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

/** Skills a project here uses, group by group, then everything else in one row that says so. */
const rows = [
  ...skillGroups.map((g) => ({ title: g.title, note: "", items: g.items.filter((s) => s.evidence?.length) })),
  {
    title: "Working knowledge",
    note: "From coursework, certifications and smaller builds, not the four projects above",
    items: skillGroups.flatMap((g) => g.items.filter((s) => !s.evidence?.length)),
  },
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
            Used in the projects above: the heavier the word, the more of them use it. Pick a project to see its own set.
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
          {rows.map((g) => (
            <div key={g.title} className="grid gap-3 lg:grid-cols-[15rem_1fr] lg:gap-10">
              <div className="pt-2">
                <h3 className="text-[1.2rem] font-semibold leading-tight">{g.title}</h3>
                {g.note ? <p className="dim mt-2 max-w-[30ch]">{g.note}</p> : null}
              </div>
              <ul
                className={`flex flex-wrap items-baseline gap-x-[0.7em] gap-y-1 leading-[1.08] ${g.note ? "text-[clamp(1.4rem,2.2vw,2.2rem)]" : "text-[clamp(1.7rem,3.5vw,3.6rem)]"}`}
              >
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
