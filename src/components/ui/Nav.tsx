"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { site } from "@/content/profile";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { useSmoothScroll } from "@/components/motion/SmoothScroll";

const links = [
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

/**
 * The header takes the colour of whatever [data-tone] block is under it,
 * slides away on the way down and comes back on the way up.
 */
export function Nav() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { scrollTo } = useSmoothScroll();
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = header.current!;
    let raf = 0;
    let last = window.scrollY;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      if (Math.abs(y - last) > 6) {
        el.dataset.hidden = String(y > last && y > 120);
        last = y;
      }
      let under: HTMLElement | null = null;
      document.querySelectorAll<HTMLElement>("[data-tone]").forEach((b) => {
        const r = b.getBoundingClientRect();
        if (r.top <= 32 && r.bottom > 32) under = b;
      });
      if (!under) return;
      const css = getComputedStyle(under);
      // Over the hero photo there is no bar, only dark text on the sky.
      const clear = (under as HTMLElement).dataset.tone === "clear";
      el.style.setProperty("--fg", clear ? "var(--color-forest)" : css.getPropertyValue("--fg"));
      el.style.backgroundColor = clear ? "transparent" : css.getPropertyValue("--bg");
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    el.dataset.hidden = "false";
    update();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [pathname]);

  const go = (e: React.MouseEvent, id: string) => {
    menu.current?.close();
    if (!isHome) return; // the link navigates to /#id
    e.preventDefault();
    scrollTo(id === "top" ? 0 : `#${id}`);
    history.replaceState(null, "", id === "top" ? "/" : `#${id}`);
  };

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-[80] -translate-y-24 bg-paddy px-4 py-2 font-semibold text-forest focus:translate-y-0">
        Skip to content
      </a>
      <header
        ref={header}
        className="fixed inset-x-0 top-0 z-50 text-[var(--fg)] transition-transform duration-300 focus-within:translate-y-0! data-[hidden=true]:-translate-y-full"
      >
        <nav aria-label="Main" className="wrap flex h-14 items-center justify-between md:h-16">
          <Link href="/" onClick={(e) => go(e, "top")} className="heading py-2 text-[1.5rem]">
            {site.name}
          </Link>
          <ul className="hidden items-center gap-8 font-semibold md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <Link href={`/#${l.id}`} onClick={(e) => go(e, l.id)} className="block py-2 decoration-2 underline-offset-[0.3em] hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.contact.github} target="_blank" rel="noreferrer" className="block py-2 decoration-2 underline-offset-[0.3em] hover:underline">
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <button type="button" aria-haspopup="dialog" className="min-h-11 px-1 font-semibold md:hidden" onClick={() => menu.current?.showModal()}>
            Menu
          </button>
        </nav>
      </header>

      <dialog ref={menu} aria-label="Menu" className="menu tone m-0 h-dvh max-h-none w-screen max-w-none px-5 pb-8 pt-2" style={{ ["--bg" as string]: "#d5ec55" }}>
        <div className="flex h-full flex-col justify-between">
          <div className="flex justify-end">
            <button type="button" className="min-h-11 px-1 font-semibold" onClick={() => menu.current?.close()}>
              Close
            </button>
          </div>
          <ul>
            {[{ id: "about", label: "About" }, links[0], { id: "skills", label: "Toolkit" }, ...links.slice(1)].map((l, i) => (
              <li key={l.id} style={{ ["--i" as string]: i }}>
                <Link href={`/#${l.id}`} onClick={(e) => go(e, l.id)} className="press display block origin-left py-1.5 text-[clamp(3rem,17vw,5.5rem)]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="flex gap-6 text-[1.2rem] font-semibold">
            <ResumeLink className="link py-2" />
            <a href={site.contact.github} target="_blank" rel="noreferrer" className="link py-2">GitHub</a>
            <a href={site.contact.linkedin} target="_blank" rel="noreferrer" className="link py-2">LinkedIn</a>
          </p>
        </div>
      </dialog>
    </>
  );
}
