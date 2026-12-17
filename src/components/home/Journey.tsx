import Image from "next/image";
import Link from "next/link";
import { Road } from "@/components/home/Road";
import { Ink } from "@/components/motion/Ink";
import { achievements, journey, journeyPhoto } from "@/content/journey";

export function Journey() {
  return (
    <section
      id="journey"
      data-tone
      aria-labelledby="journey-title"
      className="tone relative py-20 lg:py-32"
      style={{ ["--bg" as string]: "#1c5238", ["--fg" as string]: "#f2f8e6", ["--pop" as string]: "#d5ec55" }}
    >
      <div className="wrap">
        <div className="grid gap-10 short:grid-cols-2 short:items-end lg:grid-cols-[minmax(0,1fr)_minmax(0,0.62fr)] lg:items-end">
          <Ink id="journey-title" className="display text-[clamp(3.4rem,11vw,13rem)]">
            The road so far
          </Ink>
          <figure className="phone:flex phone:items-end phone:gap-4">
            <Image
              src={journeyPhoto.src}
              alt={journeyPhoto.alt}
              width={journeyPhoto.width}
              height={journeyPhoto.height}
              sizes="(min-width: 1024px) 36vw, 100vw"
              className="h-auto w-full phone:w-[42%]"
            />
            <figcaption className="dim mt-3 phone:mt-0 phone:max-w-[16ch] phone:leading-snug">{journeyPhoto.caption}</figcaption>
          </figure>
        </div>

        <div className="relative mt-16 pl-16 sm:pl-32 lg:mt-24 lg:pl-48">
          <Road />
          <ol>
          {journey.map((j) => (
            <li key={`${j.title} ${j.when}`} className="grid gap-x-10 gap-y-3 border-t-2 border-[var(--rule)] py-9 lg:grid-cols-[13rem_minmax(0,1fr)_minmax(0,1fr)]">
              <p className="text-[1.2rem] font-semibold text-[var(--pop)]">{j.when}</p>
              <div>
                <h3 className="heading text-[clamp(1.9rem,3vw,3.2rem)]">{j.title}</h3>
                <p className="mt-2 text-[1.2rem]">{j.org}</p>
              </div>
              <div className="max-w-[56ch]">
                <p>{j.body}</p>
                {j.link ? (
                  <Link href={j.link.href} className="link mt-3 inline-block py-1 font-semibold">
                    {j.link.label}
                  </Link>
                ) : null}
              </div>
            </li>
          ))}
          </ol>
        </div>

        <h3 className="heading mt-12 text-[clamp(1.8rem,3vw,3rem)]">Recognition</h3>
        <ul className="mt-6 grid gap-8 md:grid-cols-3">
          {achievements.map((a) => (
            <li key={a.title}>
              <p className="text-[1.3rem] font-semibold leading-tight">{a.title}</p>
              <p className="dim mt-2">{a.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
