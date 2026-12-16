"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lookingFor, site } from "@/content/profile";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * In the photo he looks up and to the left; the headline sits where he is looking.
 * The page opened at dawn; here the camera pulls back and the light falls to dusk.
 */
export function Contact() {
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();

  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "none", duration: 1 }, scrollTrigger: { trigger: "[data-last]", start: "top 90%", end: "bottom bottom", scrub: 0.5 } })
        .fromTo("[data-last-photo]", { scale: 1.3 }, { scale: 1 }, 0)
        .fromTo("[data-dusk]", { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.4);
    });
    return () => mm.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${site.contact.email}`;
    }
  };

  return (
    <section
      id="contact"
      ref={root}
      data-tone
      aria-labelledby="contact-title"
      className="tone relative"
      style={{ ["--bg" as string]: "#10291d", ["--fg" as string]: "#eef4e6", ["--pop" as string]: "#d5ec55" }}
    >
      <div className="grid short:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {/* In one column the photo comes between the text and the footer. */}
        <div className="flex flex-col justify-between gap-14 stack:contents short:px-10 short:py-14 lg:px-[4vw] lg:pb-10 lg:pt-28">
          <div className="stack:px-5 stack:pb-14 stack:pt-20 stack:sm:px-10">
            <h2 id="contact-title" className="display text-[clamp(3.6rem,9.6vw,11.5rem)] text-[var(--pop)]">
              {lookingFor.headline}
            </h2>
            <p className="mt-8 max-w-[44ch] text-[1.3rem] leading-snug">
              {lookingFor.text}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`mailto:${site.contact.email}`} className="btn border-paddy! bg-paddy! text-forest! hover:bg-paper!">
                Email me
              </a>
              <button type="button" onClick={copy} className="btn btn-line">
                <span aria-live="polite">{copied ? "Address copied" : "Copy my address"}</span>
              </button>
            </div>
            <p className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[1.2rem]">
              <ResumeLink />
              <a href={site.contact.linkedin} target="_blank" rel="noreferrer" className="link py-1">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a href={site.contact.github} target="_blank" rel="noreferrer" className="link py-1">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
              <span className="break-all py-1">{site.contact.email}</span>
            </p>
          </div>
          <footer className="stack:order-3 stack:px-5 stack:py-8 stack:sm:px-10 flex flex-wrap items-end justify-between gap-6">
            <p>
              <span lang="ml" className="block font-ml text-[2.2rem] font-bold leading-tight">
                ശ്രീഹരി
              </span>
              <span className="dim">{site.name}, Kochi</span>
            </p>
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                scrollTo(0);
              }}
              className="link py-1"
            >
              Back to the top
            </a>
          </footer>
        </div>
        <div data-last className="relative aspect-[3/4] overflow-hidden short:aspect-auto lg:aspect-auto">
          <div data-last-photo className="absolute inset-0 origin-[45%_75%]">
          <Image
            src="/media/portrait/forest.webp"
            alt="Sreehari S Kartha looking up through the trees, with forested hills behind"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover object-[50%_80%]"
          />
          </div>
          <div data-dusk aria-hidden="true" className="dusk absolute inset-0" />
        </div>
      </div>
    </section>
  );
}
