import Link from "next/link";
import { certifications } from "@/content/journey";
import { research } from "@/content/research";

export function Research() {
  const paper = research.paper;
  return (
    <section id="research" data-tone aria-labelledby="research-title" className="tone relative py-20 lg:py-32">
      <div className="wrap">
        <h2 id="research-title" className="display max-w-[12ch] text-[clamp(3.4rem,9vw,10rem)]">
          Results you can check
        </h2>

        {paper.verified ? (
          <article className="mt-14 lg:mt-20">
            <p className="text-[1.2rem] font-semibold text-[var(--pop)]">{(paper.presented ? paper.done : paper.upcoming).status}</p>
            <h3 className="heading mt-3 max-w-[30ch] text-[clamp(1.9rem,3.8vw,4rem)]">
              {paper.title.split(/(\S+-\S+)/).map((part, i) =>
                i % 2 ? (
                  <span key={i} className="whitespace-nowrap">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </h3>
            <div className="mt-6 grid gap-x-12 gap-y-4 lg:grid-cols-2">
              <div className="max-w-[44ch] text-[1.2rem]">
                <p className="font-semibold">{paper.venue}</p>
                <p className="mt-2">{paper.role}</p>
              </div>
              <div className="max-w-[58ch]">
                <p className="text-[1.2rem]">{paper.body}</p>
                <a href={paper.link.href} target="_blank" rel="noreferrer" className="link mt-4 inline-block py-1 font-semibold">
                  {paper.link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </article>
        ) : null}

        <ul className="mt-14 lg:mt-20">
          {research.practice.map((r) => (
            <li key={r.title} className="grid gap-x-12 gap-y-4 border-t-2 border-[var(--fg)] py-9 lg:grid-cols-2">
              <h3 className="heading max-w-[22ch] text-[clamp(1.9rem,3.2vw,3.4rem)]">{r.title}</h3>
              <div className="max-w-[58ch]">
                <p className="text-[1.2rem]">{r.body}</p>
                <Link href={r.href} className="link mt-4 inline-block py-1 font-semibold">
                  Read the {r.project} case study
                </Link>
              </div>
            </li>
          ))}
        </ul>

        <div id="certifications" className="mt-14 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <h3 className="heading text-[clamp(1.8rem,3vw,3rem)]">Certifications</h3>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c.name} className="grid gap-x-8 sm:grid-cols-[1fr_14rem]">
                <span className="font-semibold">{c.name}</span>
                <span className="dim">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
