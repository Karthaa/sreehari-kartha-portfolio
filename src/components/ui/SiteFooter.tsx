import Link from "next/link";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { site } from "@/content/profile";

export function SiteFooter() {
  return (
    <footer className="tone py-10" data-tone style={{ ["--bg" as string]: "#10291d", ["--fg" as string]: "#eef4e6" }}>
      <div className="wrap flex flex-wrap items-baseline justify-between gap-6">
        <Link href="/" className="heading py-2.5 text-[1.8rem]">
          {site.name}
        </Link>
        <p className="flex flex-wrap gap-x-7 gap-y-2">
          <ResumeLink />
          <a href={`mailto:${site.contact.email}`} className="link py-1">Email</a>
          <a href={site.contact.linkedin} target="_blank" rel="noreferrer" className="link py-1">LinkedIn</a>
          <a href={site.contact.github} target="_blank" rel="noreferrer" className="link py-1">GitHub</a>
        </p>
      </div>
    </footer>
  );
}
