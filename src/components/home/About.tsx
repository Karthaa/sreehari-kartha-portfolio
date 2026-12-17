"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Ink } from "@/components/motion/Ink";
import { about } from "@/content/profile";

gsap.registerPlugin(ScrollTrigger);

/**
 * The photo starts close on the face between the palm trunks, then the
 * garden opens out around it. On an upright phone it is a small portrait beside the facts. It sits on the right because the gaze goes left, to the text.
 */
export function About() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px) and (orientation: portrait)", () => {
      gsap.fromTo(
        "[data-photo]",
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: "[data-photo]", start: "top 85%" } },
      );
    });
    mm.add("(prefers-reduced-motion: no-preference) and (not ((max-width: 767px) and (orientation: portrait)))", () => {
      gsap.fromTo(
        "[data-photo]",
        { clipPath: "inset(21% 33% 46% 36%)", scale: 1.5 },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top 75%", end: "top -25%", scrub: 0.5 },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="about" ref={root} data-tone aria-labelledby="about-title" className="tone relative" style={{ ["--bg" as string]: "#dce6e6" }}>
      <div className="grid phone:grid-cols-[minmax(0,0.8fr)_minmax(0,1fr)] phone:gap-x-5 phone:px-5 phone:py-16 short:grid-cols-2 lg:grid-cols-2">
        <div className="top-0 self-start overflow-hidden short:sticky short:order-2 short:h-[100svh] lg:sticky lg:order-2 lg:h-[100svh]">
          <div data-photo className="relative aspect-square w-full origin-[52%_36%] phone:aspect-[3/4] short:aspect-auto short:h-full lg:aspect-auto lg:h-full">
            <picture>
              <source media="(max-width: 767px) and (orientation: portrait)" srcSet="/media/portrait/palms-small.webp" />
              <Image
                src="/media/portrait/palms.webp"
                alt="Sreehari S Kartha in a dark blue embroidered kurta, looking to one side in front of tall palms"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-[52%_50%]"
              />
            </picture>
          </div>
        </div>

        <div className="px-5 py-16 phone:contents sm:px-10 lg:pl-[4vw] lg:pr-[5vw] lg:pb-[16svh] lg:pt-[42svh]">
          <Ink id="about-title" className="heading phone:order-2 phone:col-span-2 phone:mt-12 text-[clamp(2.3rem,4.1vw,4.6rem)]">
            {about.lede}
          </Ink>
          <div className="mt-12 phone:order-3 phone:col-span-2 phone:mt-8 max-w-[58ch] space-y-6 text-[1.2rem]">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-14 grid gap-x-10 gap-y-7 phone:order-1 phone:mt-0 phone:content-between phone:gap-y-3 sm:grid-cols-2 short:grid-cols-1">
            {about.facts.map((f) => (
              <div key={f.k}>
                <dt className="dim">{f.k}</dt>
                <dd className="text-[1.3rem] font-semibold leading-tight phone:text-[1.1rem]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
