"use client";

import Link from "next/link";
import { useEffect, useRef, ViewTransition, type CSSProperties } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { alsoBuilt, earlyWork } from "@/content/journey";
import { projects, type ProjectSlug } from "@/content/projects";
import { tone } from "@/lib/tone";
import { CountField } from "@/components/work/CountField";
import { Screen } from "@/components/work/ProjectVisual";

gsap.registerPlugin(ScrollTrigger);

/**
 * Sized so every title holds its lines at full weight: the weight animates,
 * the wrapping never does. A title longer than the ones here shrinks to fit.
 */
const titleSize: Partial<Record<ProjectSlug, string>> = {
  buddy2trade: "text-[clamp(3.4rem,min(13.4vw,25svh),14.6rem)] md:[font-stretch:112%]",
  spacego: "text-[clamp(3.6rem,min(10.5vw,21svh),13rem)]",
};
const anyTitle =
  "text-[length:calc(clamp(3rem,min(15vw,21svh),13rem)*var(--fit))] lg:text-[length:calc(clamp(3.6rem,min(10.5vw,19svh),12rem)*var(--fit-lg))]";
const fit = (title: string) =>
  ({
    "--fit": Math.min(1, 16 / title.length),
    "--fit-lg": Math.min(1, 8 / Math.max(...title.split(/ (?=\S+$)/).map((l) => l.length))),
  }) as CSSProperties;

/**
 * One full-screen scene per project. Each pins while its field is drawn, then the
 * next one slides over it while it sinks back. Scroll direction and speed stay the visitor's.
 */
export function Work() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".scene", root.current).forEach((s) => {
        gsap.fromTo(
          s.querySelector("[data-title]"),
          { fontWeight: 100 },
          { fontWeight: 800, snap: { fontWeight: 10 }, ease: "none", scrollTrigger: { trigger: s, start: "top 85%", end: "top top", scrub: 0.5 } },
        );
        // As the next scene arrives, this one sinks back behind it.
        const next = s.nextElementSibling;
        if (next?.classList.contains("scene") && window.matchMedia("(min-height: 600px)").matches)
          gsap.fromTo(
            s.querySelector("[data-sink]"),
            { yPercent: 0, scale: 1, opacity: 1 },
            { yPercent: -10, scale: 0.94, opacity: 0.25, ease: "none", scrollTrigger: { trigger: next, start: "top bottom", end: "top top", scrub: 0.3 } },
          );
        // Each new scene arrives as a small film frame that grows to fill the screen.
        if (s.previousElementSibling?.classList.contains("scene") && window.matchMedia("(min-height: 600px)").matches)
          gsap.fromTo(
            s.querySelector(".scene-inner"),
            { scale: 0.8, transformOrigin: "50% 0%" },
            { scale: 1, ease: "none", scrollTrigger: { trigger: s, start: "top 95%", end: "top top", scrub: 0.3 } },
          );
        // The screenshot opens from the middle, like a pair of doors.
        const shot = s.querySelector("[data-shot]");
        if (shot)
          gsap.fromTo(
            shot,
            { clipPath: "inset(0% 50% 0% 50%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              ease: "none",
              scrollTrigger: { trigger: s, start: "top 45%", end: () => `top+=${window.innerHeight * 0.45} top`, scrub: 0.5 },
            },
          );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="work" ref={root} aria-label="Selected work" className="relative">
      {projects.map((p) => {
        const shot = "src" in p.cover ? p.cover : null;
        return (
          <article key={p.slug} className={`scene relative ${p.drawing ? "" : "scene-still"}`} aria-labelledby={`work-${p.slug}`} style={tone(p)}>
            <div className="scene-inner tone flex flex-col" data-tone>
              <div data-sink className="wrap flex min-h-0 flex-1 flex-col gap-[clamp(1rem,3.5svh,3rem)] pb-6 pt-16 md:pb-10 md:pt-20">
                <div className={`grid gap-x-12 gap-y-4 ${p.drawing ? "" : "lg:my-auto"} ${shot ? "lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)]" : ""}`}>
                  <div>
                    <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
                      <h2 id={`work-${p.slug}`} data-title className={`display w-fit whitespace-nowrap ${titleSize[p.slug] ?? anyTitle}`} style={fit(p.title)}>
                        {p.title.split(/ (?=\S+$)/).map((line, i) => (
                          <span key={line} className={shot ? "lg:block" : "max-md:block"}>
                            {i ? ` ${line}` : line}
                          </span>
                        ))}
                      </h2>
                    </ViewTransition>
                    <div className={`mt-4 grid gap-5 md:mt-6 ${shot ? "" : "md:grid-cols-[minmax(0,1fr)_auto] md:items-end"}`}>
                      <p className="max-w-[44ch] text-[1.15rem] font-medium leading-snug md:text-[clamp(1.2rem,1.6vw,1.6rem)]">{p.tagline}</p>
                      <div className="flex flex-wrap gap-3">
                        <Link href={`/work/${p.slug}`} className="btn">
                          Read the case study
                        </Link>
                        {p.live ? (
                          <a href={p.live.href} target="_blank" rel="noreferrer" className="btn btn-line">
                            Open the site<span className="sr-only"> for {p.title} (opens in a new tab)</span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                  {shot ? (
                    <div data-shot className={`ml-auto w-[min(100%,80svh)] self-end ${p.drawing ? "hidden lg:block" : "short:hidden max-lg:mx-auto max-lg:mt-6"}`}>
                      <Screen media={shot} sizes="45vw" className="w-full" />
                    </div>
                  ) : null}
                </div>
                {p.drawing ? <CountField drawing={p.drawing} className="min-h-[34svh] flex-1" /> : null}
              </div>
            </div>
          </article>
        );
      })}

      <div className="tone relative py-20 lg:py-28" data-tone style={{ ["--bg" as string]: "#fbfdf8" }}>
        <div className="wrap">
          <h2 className="heading text-[clamp(1.8rem,3vw,3rem)]">Also built</h2>
          <ul className="mt-8">
            {alsoBuilt.map((a) => (
              <li key={a.name} className="border-t-2 border-[var(--fg)]">
                <a href={a.href} target="_blank" rel="noreferrer" className="group grid gap-2 py-6 md:grid-cols-2 md:items-baseline">
                  <span className="display text-[clamp(2.6rem,6vw,6rem)] transition-colors group-hover:text-[var(--pop)]">{a.name}</span>
                  <span className="max-w-[40ch] text-[1.2rem]">
                    {a.note}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <h3 className="heading mt-14 text-[clamp(1.5rem,2vw,2rem)]">Coursework and first attempts</h3>
          <ul className="mt-6 grid gap-x-12 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {earlyWork.map((a) => (
              <li key={a.name}>
                <a href={a.href} target="_blank" rel="noreferrer" className="link inline-block py-1 text-[1.2rem] font-semibold">
                  {a.name}
                  <span className="sr-only"> on GitHub (opens in a new tab)</span>
                </a>
                <p className="dim max-w-[38ch]">{a.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
