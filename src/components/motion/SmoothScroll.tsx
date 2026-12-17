"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Ctx = { scrollTo: (target: string | number | HTMLElement, offset?: number) => void };
const ScrollCtx = createContext<Ctx>({
  scrollTo: (target) => {
    if (typeof target === "number") window.scrollTo({ top: target });
    else if (typeof target === "string") document.querySelector(target)?.scrollIntoView();
    else target.scrollIntoView();
  },
});
export const useSmoothScroll = () => useContext(ScrollCtx);

/**
 * Lenis smoothing, driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Off for reduced motion and for touch input (native scrolling is better there).
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const [ctx] = useState<Ctx>(() => ({
    scrollTo: (target, offset = 0) => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target as never, { offset, duration: 1.4 });
        return;
      }
      const el =
        typeof target === "string" ? document.querySelector<HTMLElement>(target) : typeof target === "number" ? null : target;
      const top = typeof target === "number" ? target : el ? el.getBoundingClientRect().top + window.scrollY + offset : 0;
      window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
    },
  }));

  // Lay out the whole page now, before any scroll animation measures it (see globals.css).
  useLayoutEffect(() => {
    document.documentElement.dataset.ready = "";
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduce || coarse) return;

    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, anchors: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // New route: start at the top, recalculate triggers once layout settles.
  // The first page is left alone, so a refresh keeps the reader's place.
  const shown = useRef(pathname);
  useEffect(() => {
    const moved = shown.current !== pathname;
    shown.current = pathname;
    if (moved && !window.location.hash) {
      lenisRef.current?.scrollTo(0, { immediate: true });
      window.scrollTo(0, 0);
    }
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return <ScrollCtx.Provider value={ctx}>{children}</ScrollCtx.Provider>;
}
