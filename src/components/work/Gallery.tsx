import type { Media } from "@/content/projects";
import { Screen } from "./ProjectVisual";

/**
 * Wide screenshots in a strip: swipe on touch, arrow keys when focused.
 * Phone screenshots stand on their own below, at a readable size.
 */
export function Gallery({ items, label }: { items: Media[]; label: string }) {
  if (!items.length) return null;
  const wide = items.filter((m) => m.frame !== "phone");
  const phone = items.filter((m) => m.frame === "phone");
  return (
    <section aria-label={label} className="tone py-16 lg:py-24" data-tone>
      <ul
        tabIndex={0}
        aria-label={`${label}, scrollable`}
        className="flex snap-x snap-mandatory items-end gap-6 overflow-x-auto scroll-px-5 px-5 pb-6 sm:scroll-px-10 sm:px-10 lg:gap-10"
      >
        {wide.map((m) => (
          <li key={m.src} className="w-[85vw] shrink-0 snap-start short:w-[52vw] lg:w-[56vw]">
            {m.caption ? <p className="mb-4 max-w-[46ch] text-[1.2rem] font-medium leading-snug">{m.caption}</p> : null}
            <Screen media={m} sizes="(min-width: 1024px) 56vw, 85vw" className="w-full" />
          </li>
        ))}
      </ul>
      {phone.map((m) => (
        <figure key={m.src} className="wrap mt-14 grid items-center gap-8 md:grid-cols-2 md:gap-16">
          <Screen media={m} sizes="320px" className="w-[min(78vw,320px)] md:ml-auto" />
          {m.caption ? <figcaption className="heading max-w-[18ch] text-[clamp(1.8rem,3vw,3rem)]">{m.caption}</figcaption> : null}
        </figure>
      ))}
    </section>
  );
}
