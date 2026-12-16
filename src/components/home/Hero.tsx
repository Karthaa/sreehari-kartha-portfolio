"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { site } from "@/content/profile";
import { Mist } from "@/components/home/Mist";
import { Walk } from "@/components/home/Walk";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

const letters = (s: string, from: number) =>
  s.split("").map((ch, i) => (
    <span key={i} style={{ ["--i" as string]: from + i }}>
      {ch}
    </span>
  ));

/**
 * One photograph in two layers: the empty valley, and the figure cut out
 * of it. The name and the mist stand between them.
 * The shot: dawn breaks as the film bars open (CSS, plays once). Scrolling flies
 * the camera past the figure and through the name until mist fills the frame.
 * Then he walks out of that mist. Its colour is the colour of the next section,
 * so the two join without a cut.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const fog = useRef({ v: 0 });
  const walk = useRef({ v: 0 });
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "none" }, scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 } })
        .to("[data-copy]", { autoAlpha: 0, y: -50, duration: 0.14 }, 0)
        .to("[data-back]", { scale: 1.45, duration: 1 }, 0)
        .to("[data-front]", { scale: 2.2, yPercent: 105, duration: 0.52, ease: "power1.in" }, 0)
        .to("[data-shade]", { opacity: 0, duration: 0.25 }, 0.18)
        .to("[data-name]", { yPercent: -16, scale: 1.5, duration: 0.8 }, 0)
        .to("[data-name]", { autoAlpha: 0, duration: 0.2 }, 0.38)
        .to(fog.current, { v: 1, duration: 0.5 }, 0.14)
        .to("[data-veil]", { opacity: 1, duration: 0.13 }, 0.44)
        .to("[data-walk]", { opacity: 1, duration: 0.15 }, 0.5)
        .to(walk.current, { v: 1, duration: 1.1 }, 0.5)
        .to({}, { duration: 0.1 }, 1.6);
    });
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)", () => {
      const el = root.current!;
      const depth: [string, number][] = [["[data-back]", -12], ["[data-name]", 10], ["[data-front]", 24]];
      const moves = depth.map(([sel, by]) => ({ by, x: gsap.quickTo(sel, "x", { duration: 1.1, ease: "power3.out" }) }));
      const move = (e: PointerEvent) => moves.forEach((l) => l.x((0.5 - e.clientX / window.innerWidth) * 2 * l.by));
      const rest = () => moves.forEach((l) => l.x(0));
      el.addEventListener("pointermove", move, { passive: true });
      el.addEventListener("pointerleave", rest);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", rest);
      };
    });
    return () => mm.revert();
  }, []);

  const jump = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollTo(`#${id}`);
  };

  return (
    <section
      id="top"
      ref={root}
      data-tone="clear"
      aria-labelledby="hero-title"
      className="hero tone relative"
      style={{ ["--bg" as string]: "#10291d", ["--fg" as string]: "#fbfdf8" }}
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div data-back className="hero-stage hero-back">
          <Image src="/media/portrait/hill-plate.webp" alt="" fill priority sizes="178vh" className="object-cover" />
        </div>

        <h1 id="hero-title" data-name className="hero-name">
          <span className="sr-only">{site.name}</span>
          <span aria-hidden="true">{letters("SREE", 0)}</span>
          <span aria-hidden="true">{letters("HARI", 4)}</span>
        </h1>

        <Mist fog={fog} />

        <div data-front className="hero-stage">
          <Image
            src="/media/portrait/hill-cutout.webp"
            alt="Sreehari S Kartha in sunglasses and a palm-print shirt, on a hilltop above green Kerala countryside"
            fill
            priority
            sizes="178vh"
            className="object-cover"
          />
        </div>

        <div aria-hidden="true" data-shade className="absolute inset-x-0 bottom-0 h-[50%] bg-gradient-to-t from-forest via-forest/75 to-transparent md:h-[38%] md:via-forest/40" />

        <div aria-hidden="true" className="hero-night" />
        <div aria-hidden="true" className="hero-sun" />
        <div aria-hidden="true" data-veil className="absolute inset-0 bg-haze opacity-0" />
        <Walk p={walk} />
        <div aria-hidden="true" className="hero-bar top-0 origin-top" />
        <div aria-hidden="true" className="hero-bar bottom-0 origin-bottom" />

        <div data-copy className="wrap absolute inset-x-0 bottom-0 grid gap-5 pb-7 md:grid-cols-2 md:items-end md:pb-10">
          <p className="max-w-[25ch] text-[1.3rem] font-medium leading-[1.2] md:text-[clamp(1.4rem,2vw,2.1rem)]">
            {site.role}, from Kochi. {site.intro}
          </p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href="#work" onClick={(e) => jump(e, "work")} className="btn max-[379px]:px-4 border-paddy! bg-paddy! text-forest! hover:bg-paper!">
              See the work
            </a>
            <ResumeLink arrow className="btn btn-line max-[379px]:px-4" />
          </div>
        </div>
      </div>
    </section>
  );
}
