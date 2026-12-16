"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/** The photo opens from a thin line of light, like a screen when the projector starts. */
export function Screen({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        ref.current,
        { clipPath: "inset(48% 0% 48% 0%)", filter: "brightness(2.2)" },
        { clipPath: "inset(0% 0% 0% 0%)", filter: "brightness(1)", ease: "none", scrollTrigger: { trigger: ref.current, start: "top 88%", end: "top 45%", scrub: 0.5 } },
      );
    });
    return () => mm.revert();
  }, []);
  return <div ref={ref}>{children}</div>;
}
