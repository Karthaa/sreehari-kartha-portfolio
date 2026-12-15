// Checks the built site in out/: every internal link, anchor and picture
// exists, and nothing mentions a year of study or a semester.
// Run through `npm run check`, which lints and builds first.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";

const out = "out";
const pages = readdirSync(out, { recursive: true }).map(String).filter((f) => f.endsWith(".html"));
const html = new Map(pages.map((f) => [f.split(sep).join("/"), readFileSync(join(out, f), "utf8")]));
const problems = new Set();

const decode = (s) => s.replaceAll("&amp;", "&").replaceAll("&quot;", '"').replaceAll("&#x27;", "'");
const fileFor = (path) => {
  const p = decodeURIComponent(path).replace(/^\//, "");
  return [p, join(p, "index.html"), `${p}.html`].map((f) => join(out, f)).find((f) => existsSync(f) && statSync(f).isFile());
};

for (const [page, text] of html) {
  for (const [, raw] of text.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = decode(raw);
    if (/^(https?:|mailto:|tel:|data:)/.test(url)) continue;
    const [path, anchor] = url.split("#");
    const file = path ? fileFor(path.split("?")[0]) : join(out, page);
    if (!file) problems.add(`${page}: "${url}" does not exist`);
    else if (anchor && file.endsWith(".html")) {
      const target = html.get(relative(out, file).split(sep).join("/"));
      if (!target?.includes(`id="${anchor}"`)) problems.add(`${page}: "${url}" points to a part of the page that does not exist`);
    }
  }
  const words = text.replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<[^>]+>/g, " ");
  const stale = words.match(/\bsemester\b|\b(?:[1-4](?:st|nd|rd|th)|first|second|third|fourth|final)[- ]year\b(?! (?:running|in a row))/i);
  if (stale) problems.add(`${page}: "${stale[0]}" will go out of date. Use the graduation year from profile.ts instead`);
}

if (problems.size) {
  console.error(`\n${problems.size} to fix:\n- ${[...problems].join("\n- ")}\n`);
  process.exit(1);
}
console.log(`\nAll good: ${html.size} pages, every link and picture found.\n`);
