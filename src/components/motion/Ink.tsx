"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * A heading that fills with ink as it scrolls in: hairline to heavy.
 * Lines are measured at full weight first and then locked, so the text
 * never re-wraps while the weight changes.
 */
export function Ink({ children, className = "", id, as: Tag = "h2", end = "top 45%" }: { children: ReactNode; className?: string; id?: string; as?: "h2" | "h3"; end?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current!;
    const full = Number(getComputedStyle(el).fontWeight);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const split = SplitText.create(el, {
        type: "lines",
        autoSplit: true,
        onSplit: (self) => {
          gsap.set(self.lines, { whiteSpace: "nowrap" });
          return gsap.fromTo(
            self.lines,
            { fontWeight: 100 },
            { fontWeight: full, snap: { fontWeight: 10 }, ease: "none", stagger: 0.25, scrollTrigger: { trigger: el, start: "top 96%", end, scrub: 0.4 } },
          );
        },
      });
      return () => split.revert();
    });
    return () => mm.revert();
  }, [end]);
  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
