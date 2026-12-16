# Sreehari S Kartha, portfolio

A finished, live-quality site. Most requests are content edits: make them in `src/content/` and leave the design alone.

## Content edits

- `EDITING.md` says which file holds what, and how to add a project. Read it first.
- Change only what was asked. Do not restyle, rename files, add packages or edit components for a content change.
- The types in `src/content/projects/types.ts` describe every project field.
- Run `npm run check` when done. It must end with "All good".

## Rules for the words

- Never write a year of study, a semester, "currently" or an age. They go out of date. "present" in a date range is fine. The degree comes from `education` in `profile.ts`.
- Never invent a fact, number, date, link or quote. Take them from the owner, the resume or the project's repository, and ask if one is missing. Dates must make sense together.
- The name is exactly "Sreehari S Kartha". Use "they" if a pronoun is needed.
- A `drawing` shows one mark per real counted thing. Its `count` must be a true number that the case study also states.
- Leave out `live` or `source` when there is no public link. Never point a button at a placeholder.
- `research.paper` is selected for a poster, not published. Say "a team of five" on the site, not "author" or "co-author", do not name the others, and never write "published" until the owner confirms it. `presented` flips to `true` by itself on 4 January 2027 (`.github/workflows/paper-presented.yml`); do not flip it earlier.
- Plain, short sentences. No hype.

## Design edits, only when asked

`README.md` explains the colours, type, drawings and motion. Keep reduced motion, keyboard focus and phone layouts working, and look at the page at 390 and 1440 pixels wide.

Do not deploy, push or publish unless the owner asks for it.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
