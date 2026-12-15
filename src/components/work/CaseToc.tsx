"use client";

import { useEffect, useState } from "react";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

export function CaseToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);
  const { scrollTo } = useSmoothScroll();
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

 return (
    <nav aria-label="On this page" className="sticky top-24 hidden lg:block">
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(`#${i.id}`, -80);
                history.replaceState(null, "", `#${i.id}`);
              }}
              aria-current={i.id === active ? "location" : undefined}
              className="dim block py-1 leading-tight hover:underline aria-[current]:font-bold aria-[current]:text-[var(--fg)]"
            >
              {i.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
