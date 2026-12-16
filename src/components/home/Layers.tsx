"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * What the paper is about, shown with his own photo: one flat picture that
 * comes apart into layers. It is an illustration, not output from the model,
 * and the caption says so. Without motion the layers simply stand apart.
 */
export function Layers() {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        root.current,
        { "--apart": 0 },
        { "--apart": 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top 70%", end: "center 42%", scrub: 0.6 } },
      );
    });
    return () => mm.revert();
  }, []);

  const photo = { fill: true, sizes: "(min-width: 1024px) 44vw, 90vw", className: "object-cover" } as const;
  return (
    <figure ref={root} className="layers">
      <div className="layers-stage" role="img" aria-label="Sreehari's hilltop photo separated into three layers: the valley, the mist and him">
        <div className="layers-turn">
          <div className="layers-sheet" style={{ ["--z" as string]: -1 }}>
            <Image src="/media/portrait/hill-plate.webp" alt="" {...photo} />
          </div>
          <div className="layers-sheet layers-mist" style={{ ["--z" as string]: 0 }} />
          <div className="layers-sheet" style={{ ["--z" as string]: 1 }}>
            <Image src="/media/portrait/hill-cutout.webp" alt="" {...photo} />
          </div>
        </div>
      </div>
      <figcaption className="dim mt-4">The idea, drawn with one of my own photos. Not output from the model.</figcaption>
    </figure>
  );
}
