import { site } from "@/content/profile";

/** Downloads the PDF. To update it, replace the file in /public and keep the name. */
export function ResumeLink({ className = "link py-1", arrow = false }: { className?: string; arrow?: boolean }) {
  return (
    <a href={site.resume} download aria-label="Download resume (PDF)" className={`group ${className}`}>
      Resume
      {arrow ? (
        <svg aria-hidden="true" viewBox="0 0 16 18" className="-mt-0.5 ml-2.5 h-[1.05em] w-auto" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M8 1v10.5M3.2 7 8 11.8 12.8 7" className="transition-transform duration-300 group-hover:translate-y-[1.5px] motion-reduce:transition-none" />
          <path d="M1 16.5h14" />
        </svg>
      ) : null}
    </a>
  );
}
