import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getProject, projects, type Section } from "@/content/projects";
import { site } from "@/content/profile";
import { tone } from "@/lib/tone";
import { CaseToc } from "@/components/work/CaseToc";
import { CountField } from "@/components/work/CountField";
import { B2TDiagram } from "@/components/work/Diagrams";
import { DiagramSteps } from "@/components/work/DiagramSteps";
import { Gallery } from "@/components/work/Gallery";
import { ProjectLinks } from "@/components/work/ProjectLinks";
import { Screen } from "@/components/work/ProjectVisual";
import { SiteFooter } from "@/components/ui/SiteFooter";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.tagline, openGraph: { title: `${p.title} by ${site.name}`, description: p.tagline, url: `/work/${p.slug}/`, siteName: site.name, images: ["/preview.jpg"] } } : {};
}

/** Titles wrap between words; one very long word shrinks to fit. */
const titleSize = "text-[length:calc(clamp(3.6rem,13.4vw,17rem)*var(--fit))]";
const fit = (title: string) => ({ "--fit": Math.min(1, 11 / Math.max(...title.split(" ").map((w) => w.length))) }) as CSSProperties;

function SectionBlock({ s }: { s: Section }) {
  return (
    <section id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-20 pb-16 lg:pb-24">
      <h2 id={`${s.id}-h`} className="heading text-[clamp(2.2rem,4vw,4rem)]">
        {s.title}
      </h2>
      {s.body?.map((b) => (
        <p key={b} className="mt-6 max-w-[62ch] text-[1.25rem]">
          {b}
        </p>
      ))}
      {s.list ? (
        <dl className="mt-8 grid gap-x-12 gap-y-8 sm:grid-cols-2">
          {s.list.map((item) => (
            <div key={item.title}>
              <dt className={/^[\d.,]+%?$/.test(item.title) ? "display text-[5rem] text-[var(--pop)]" : "text-[1.35rem] font-bold leading-tight"}>{item.title}</dt>
              <dd className="mt-2 max-w-[46ch]">{item.body}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </section>
  );
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const idx = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(idx + 1) % projects.length];
  const toc = [...p.sections.map((s) => ({ id: s.id, title: s.title })), { id: "stack", title: "Technology" }, { id: "explore", title: "Explore it" }];
  const split = p.sections.findIndex((s) => s.id === "features") + 1;
  const cover = p.cover;

  return (
    <>
      <main id="main">
        <header className="tone pb-14 pt-24 lg:pb-20 lg:pt-28" data-tone style={tone(p)}>
          <div className="wrap">
            <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
              <h1 className={`display w-fit ${titleSize}`} style={fit(p.title)}>{p.title}</h1>
            </ViewTransition>
            <div className="mt-8 grid gap-10 lg:grid-cols-2 lg:gap-16">
              <div>
                <p className="max-w-[36ch] text-[clamp(1.35rem,2vw,2rem)] font-medium leading-snug">{p.tagline}</p>
                <div className="mt-8">
                  <ProjectLinks project={p} />
                </div>
              </div>
              <dl className="grid content-start gap-x-8 gap-y-6 sm:grid-cols-2">
                {[
                  { k: "Role", v: p.role },
                  { k: "When", v: p.year },
                  ...(p.context ? [{ k: "Context", v: p.context.replace(" · ", ", ") }] : []),
                  { k: "Status", v: p.status.label },
                ].map((m) => (
                  <div key={m.k}>
                    <dt className="dim">{m.k}</dt>
                    <dd className="text-[1.2rem] font-semibold leading-tight">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {p.drawing ? <CountField drawing={p.drawing} className="mt-14 h-[60svh] short:h-[85svh]" /> : null}
          </div>
        </header>

        <div className="tone pt-16 lg:pt-24" data-tone>
          <div className="wrap">
            {"diagram" in cover ? (
              <>
                <DiagramSteps className="md:hidden" />
                <div className="max-md:hidden">
                  <B2TDiagram color="#1c5238" className="block h-auto w-full" />
                </div>
              </>
            ) : (
              <Screen media={cover} sizes="(min-width: 1720px) 1580px, 100vw" className="w-full" />
            )}
            <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-20">
              <aside>
                <CaseToc items={toc} />
              </aside>
              <div>
                {p.sections.slice(0, split).map((s) => (
                  <SectionBlock key={s.id} s={s} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ ["--bg" as string]: "#dce6e6" }}>
          <Gallery items={p.gallery} label={`${p.title} screenshots`} />
        </div>

        <div className="tone pt-16 lg:pt-24" data-tone>
          <div className="wrap lg:pl-[calc(20rem+4vw)]!">
            {p.sections.slice(split).map((s) => (
              <SectionBlock key={s.id} s={s} />
            ))}
            <section id="stack" aria-labelledby="stack-h" className="scroll-mt-20 pb-16 lg:pb-24">
              <h2 id="stack-h" className="heading text-[clamp(2.2rem,4vw,4rem)]">Technology</h2>
              <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 text-[clamp(1.3rem,2vw,2rem)] font-medium">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </section>
            <section id="explore" aria-labelledby="explore-h" className="scroll-mt-20 pb-20 lg:pb-28">
              <h2 id="explore-h" className="heading text-[clamp(2.2rem,4vw,4rem)]">Explore it yourself</h2>
              <p className="mb-8 mt-6 max-w-[62ch] text-[1.25rem]">{p.status.detail}</p>
              <ProjectLinks project={p} />
            </section>
          </div>
        </div>

        <Link href={`/work/${next.slug}`} data-tone className="tone group block py-16 lg:py-24" style={tone(next)}>
          <span className="wrap block">
            <span className="block text-[1.2rem] font-semibold">Next case study</span>
            <ViewTransition name={`title-${next.slug}`} share="morph" default="none">
              <span style={fit(next.title)} className="display mt-3 block w-fit text-[length:calc(clamp(3.6rem,13.4vw,17rem)*var(--fit))] decoration-[0.05em] underline-offset-[0.1em] group-hover:underline">{next.title}</span>
            </ViewTransition>
          </span>
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
