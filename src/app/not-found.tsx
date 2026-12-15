import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="tone flex min-h-svh flex-col items-start justify-center gap-8 px-5 sm:px-10" style={{ ["--bg" as string]: "#d5ec55" }}>
      <h1 className="display text-[clamp(4rem,14vw,14rem)]">No page here</h1>
      <p className="max-w-[40ch] text-[1.3rem]">The address may be mistyped, or the page has moved.</p>
      <Link href="/" className="btn">Go to the home page</Link>
    </main>
  );
}
