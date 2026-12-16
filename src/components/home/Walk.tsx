"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";

const FRAMES = 57;
const src = (i: number) => `/media/walk/${String(i).padStart(2, "0")}.webp`;

/**
 * He walks out of the mist. The frames are his own clip, restyled with a suit in Gemini, with the room removed;
 * the scroll turns them (p.v from 0 to 1). Far away he is only a shape in the haze.
 * The frames load after the page itself, and never for reduced motion.
 */
export function Walk({ p }: { p: RefObject<{ v: number }> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const frames: (HTMLImageElement | undefined)[] = [];
    let stopped = false;
    let shown = "";

    const draw = () => {
      const v = p.current.v;
      const want = Math.round(v * (FRAMES - 1));
      let i = want;
      while (i >= 0 && !frames[i]) i--;
      const now = `${v.toFixed(4)}/${i}`;
      if (now === shown) return;
      shown = now;
      c.clearRect(0, 0, canvas.width, canvas.height);
      if (v <= 0 || i < 0) return;
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = Math.min(1, v * 5);
      c.drawImage(frames[i]!, 0, 0, canvas.width, canvas.height);
      c.globalCompositeOperation = "source-atop";
      c.globalAlpha = 0.86 * Math.max(0, 1 - v / 0.8) ** 1.3;
      c.fillStyle = "#dce6e6";
      c.fillRect(0, 0, canvas.width, canvas.height);
    };

    const load = async () => {
      // Every fourth frame first, so a fast scroll already has a walk to show.
      // Phones get every second frame: half the data, and the walk still reads smoothly.
      const small = window.matchMedia("(max-width: 700px)").matches;
      const order = (small ? [0, 2] : [0, 2, 1, 3]).flatMap((o) => Array.from({ length: FRAMES }, (_, i) => i).filter((i) => i % 4 === o));
      const next = async (): Promise<void> => {
        const i = order.shift();
        if (i === undefined || stopped) return;
        const img = new Image();
        img.src = src(i);
        await img.decode().then(
          () => {
            frames[i] = img;
          },
          () => {},
        );
        return next();
      };
      await Promise.all([next(), next(), next(), next()]);
    };
    gsap.ticker.add(draw);
    if (document.readyState === "complete") load();
    else window.addEventListener("load", load, { once: true });

    return () => {
      stopped = true;
      gsap.ticker.remove(draw);
      window.removeEventListener("load", load);
    };
  }, [p]);

  return (
    <div data-walk aria-hidden="true" className="absolute inset-0 overflow-hidden opacity-0">
      <div className="walk-sun" />
      <div className="walk-mist" />
      <canvas ref={ref} width={720} height={1010} className="hero-walk" />
      <div className="walk-mist walk-mist-near" />
    </div>
  );
}
