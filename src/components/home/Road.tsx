"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const roadWidth = (w: number) => Math.max(15, w * 0.2);

type Plan = { w: number; h: number; d: string; stones: { x: number; y: number }[] };

/**
 * A road that winds past the list beside it, laid down as you scroll,
 * with one milestone per entry (yellow-capped, like the ones on Kerala
 * highways). Headlights lead the way. It measures the list, so it fits whatever the text does.
 */
export function Road() {
  const svg = useRef<SVGSVGElement>(null);
  const [plan, setPlan] = useState<Plan | null>(null);

  useEffect(() => {
    const el = svg.current!;
    const list = el.parentElement!.querySelector("ol")!;
    const measure = () => {
      const w = el.clientWidth;
      const h = el.clientHeight;
      const top = el.getBoundingClientRect().top;
      const road = roadWidth(w);
      const left = road * 0.75;
      const right = w - road * 1.7;
      const stops = [...list.children].map((li) => li.getBoundingClientRect().top - top + 58);
      // The road swings out to the right halfway between stops and back left at each one.
      const pts: [number, number][] = [[w * 0.5, -10]];
      stops.forEach((y, i) => {
        pts.push([left, y]);
        const next = stops[i + 1] ?? h;
        pts.push([right, (y + next) / 2]);
      });
      pts.push([w * 0.4, h + 10]);
      let d = `M${pts[0]}`;
      for (let i = 1; i < pts.length; i++) {
        const [x0, y0] = pts[i - 1];
        const [x1, y1] = pts[i];
        const my = (y0 + y1) / 2;
        d += `C${x0} ${my} ${x1} ${my} ${x1} ${y1}`;
      }
      setPlan({ w, h, d, stones: stops.map((y) => ({ x: left + road * 1.05, y })) });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(list);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!plan) return;
    const el = svg.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Length 1000, not 1: GSAP rounds this value, so a length of 1 would jump from nothing to all.
      gsap.fromTo(
        el.querySelector("[data-lay]"),
        { strokeDashoffset: 1000 },
        { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 70%", scrub: 0.5 } },
      );
      const path = el.querySelector<SVGPathElement>("[data-lay]")!;
      const lights = el.querySelector("[data-lights]")!;
      const total = path.getTotalLength();
      const drive = (t: number) => {
        const a = path.getPointAtLength(Math.max(0, t - 0.004) * total);
        const b = path.getPointAtLength(Math.max(0.004, t) * total);
        lights.setAttribute("transform", `translate(${b.x} ${b.y}) rotate(${(Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI - 90})`);
        lights.setAttribute("opacity", String(Math.min(1, t * 20, (1 - t) * 20)));
      };
      drive(0);
      const at = { t: 0 };
      gsap.to(at, {
        t: 1,
        ease: "none",
        onUpdate: () => drive(at.t),
        scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 70%", scrub: 0.5 },
      });
      el.querySelectorAll("[data-stone]").forEach((s, i) =>
        gsap.fromTo(
          s,
          { scaleY: 0 },
          {
            scaleY: 1,
            duration: 0.5,
            ease: "back.out(2)",
            transformOrigin: "50% 100%",
            scrollTrigger: { trigger: el, start: `top+=${plan.stones[i].y} 72%`, toggleActions: "play none none reverse" },
          },
        ),
      );
    });
    return () => mm.revert();
  }, [plan]);

  const road = plan ? roadWidth(plan.w) : 0;
  const sw = road * 0.82;
  const sh = sw * 1.35;
  return (
    <svg ref={svg} aria-hidden="true" className="absolute inset-y-0 left-0 h-full w-12 overflow-visible sm:w-24 lg:w-36">
      {plan ? (
        <>
          <mask id="road-laid" maskUnits="userSpaceOnUse" x={-road} y="0" width={plan.w + road * 2} height={plan.h}>
            <path data-lay d={plan.d} pathLength={1000} strokeDasharray="1000 1000" fill="none" stroke="#fff" strokeWidth={road + 4} />
          </mask>
          <g mask="url(#road-laid)" fill="none">
            <path d={plan.d} stroke="var(--color-forest)" strokeWidth={road} />
            <path d={plan.d} stroke="var(--color-paddy)" strokeWidth={Math.max(1.5, road * 0.09)} strokeDasharray={`${road * 0.6} ${road * 0.55}`} />
          </g>
          <radialGradient id="road-light" cx="50%" cy="0%" r="100%">
            <stop offset="0" stopColor="#fff4cf" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="var(--color-lamp)" stopOpacity="0.5" />
            <stop offset="1" stopColor="var(--color-lamp)" stopOpacity="0" />
          </radialGradient>
          <g data-lights opacity="0">
            <path d={`M${-road * 0.3} 0L${-road * 1.5} ${road * 4}H${road * 1.5}L${road * 0.3} 0z`} fill="url(#road-light)" />
            <circle cx={-road * 0.2} r={road * 0.11} fill="#fffbe8" />
            <circle cx={road * 0.2} r={road * 0.11} fill="#fffbe8" />
          </g>
          {plan.stones.map((s) => (
            <g key={s.y} data-stone>
              <path d={`M${s.x} ${s.y}v${-sh + sw / 2}a${sw / 2} ${sw / 2} 0 0 1 ${sw} 0v${sh - sw / 2}z`} fill="var(--color-paper)" />
              <path d={`M${s.x} ${s.y - sh + sw * 0.66}v${-sw * 0.16}a${sw / 2} ${sw / 2} 0 0 1 ${sw} 0v${sw * 0.16}z`} fill="var(--color-lamp)" />
            </g>
          ))}
        </>
      ) : null}
    </svg>
  );
}
