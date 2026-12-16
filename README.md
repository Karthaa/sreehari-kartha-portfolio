# Sreehari S Kartha

**AI and ML engineer in training, from Kochi, Kerala.** I build research pipelines, models and products, and I show the working.

[**sreehariskartha.vercel.app**](https://sreehariskartha.vercel.app)

[LinkedIn](https://linkedin.com/in/sreehariskartha) | [GitHub](https://github.com/Karthaa) | [Email](mailto:sreehariskartha123@gmail.com) | [Resume](https://sreehariskartha.vercel.app/Sreehari-S-Kartha-Resume.pdf)

[![The home page of Sreehari S Kartha's portfolio](docs/home.webp)](https://sreehariskartha.vercel.app)

This repository is the source of my personal portfolio. It is where I show what I have built, how I tested it, and what it cannot do yet. I study Computer Science and Engineering (AI & ML) at Jain (Deemed-to-be University), Kochi, graduating in 2028, and work as an AI Engineer Intern at Orunbase.

## Projects on the site

| Project | What it is | Links |
|---|---|---|
| **Buddy2Trade** | A personal research system for Indian equities that is built to doubt its own results | [Case study](https://sreehariskartha.vercel.app/work/buddy2trade/) |
| **Harvest Lens** | Crop yield forecasts for 30 Indian states, tested only on years the model had never seen | [Case study](https://sreehariskartha.vercel.app/work/harvest-lens/), [live](https://harvest-lens-opal.vercel.app), [code](https://github.com/Karthaa/harvest-lens) |
| **SpaceGo** | Book any space in Kochi by the hour or the day, with an MCP server for AI assistants | [Case study](https://sreehariskartha.vercel.app/work/spacego/), [code](https://github.com/Karthaa/spacego-2) |
| **Kshetra Sannidhi** | A source-backed record of Kerala temples, with a Malayalam calendar engine | [Case study](https://sreehariskartha.vercel.app/work/kshetra-sannidhi/), [live](https://kshetra-sannidhi.vercel.app), [code](https://github.com/Karthaa/kshetra-sannidhi) |

## How it is built

Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP and Lenis, exported as a fully static site and hosted on Vercel. There is no server, database or tracking.

Every drawing on the home page shows one mark for each real, counted thing: 11,000 tested variations, 7,874 forecasts, 64 venues, 126 temples.

## Edit it, with or without AI

All the words live in small files in `src/content/`. **[EDITING.md](EDITING.md) is the guidebook**: which file holds what, how to add a project, how to edit on GitHub in the browser, and messages to paste into any AI tool. AI coding tools read their rules from [AGENTS.md](AGENTS.md).

## Run it

Open a terminal in this folder (`portfolio`, the one with `package.json`), not the folder above it.

You need Node 20.9+ (22 recommended).

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in ./out
npx serve out    # preview the production build
```

`npm run check` lints, builds and checks every link. Vercel runs it too, so an edit that breaks something never replaces the live site.

Rules the content follows: no invented metrics, no fake buttons. A project shows **Visit live project** only when `live` is set, and **View source on GitHub** only when `source` is set; otherwise its `noLiveNote` / `noSourceNote` text is shown.

**The research paper** is in `src/content/research.ts`. It has been selected for a poster presentation, not published. On 4 January 2027 a scheduled GitHub Action sets `presented: true`, and the site changes from "Presenting" to "Presented". If the presentation does not happen, delete `.github/workflows/paper-presented.yml` before then. Keep "co-author": the other authors are not named.

## Publishing

Every push to `main` goes live on Vercel by itself. If the address changes, update `url` in `src/content/profile.ts`: the sitemap, link previews and search data follow it.

## The design

- **Colour** comes from the photographs: paddy field, hills, haze, temple door. Tokens are in `src/app/globals.css`; each project's palette is `colors` in its own file.
- **Type** is Anek Latin (variable width and weight), with Anek Malayalam for the name in the footer.
- **The counted drawings** (`src/components/work/CountField.tsx`) draw exactly one mark per real thing: 11,000 parameter variations, 7,874 tested forecasts, 64 venues, 126 temples. If a number changes, change `drawing.count` and the case study, both in that project's file.

## Updating the resume

Replace `public/Sreehari-S-Kartha-Resume.pdf` and keep the file name. Every Resume link points to it.

## How the motion works

- `src/components/motion/SmoothScroll.tsx`: Lenis on desktop mouse and trackpad only, synced to GSAP. Touch and reduced motion use native scrolling.
- `Hero.tsx`: the hilltop photo in two layers (`hill-plate.webp`, the empty valley, and `hill-cutout.webp`, the figure) with the name between them. Layers shift with the scroll and, on desktop, the pointer.
- The day (`cinematic-v2`): the page opens at dawn behind film bars (`.hero-night`, `.hero-sun`, `.hero-bar` in `globals.css`), the scroll flies past the figure into mist, he walks out of it (`Walk.tsx`, frames in `public/media/walk/`), and the last photo falls to dusk (`.dusk`).
- `Layers.tsx`: the paper's idea shown with the hilltop photo, which comes apart into three sheets. It is an illustration and the caption must keep saying so.
- `Mist.tsx`: a small WebGL mist at a third of the resolution. It clears around the pointer, stops off screen, and is absent without WebGL.
- `About.tsx`: the photo starts close on the face and opens out to the palms.
- `Work.tsx`: one pinned scene per project; each next one grows from a small frame over the last, which sinks back. Titles hold their lines while their weight changes.
- `CountField.tsx`: drawings ease towards the scroll position and react to the pointer or a finger. They stop painting off screen, and slow machines paint every other frame.
- `Road.tsx`: the road in Journey, measured from the list beside it, so adding an entry adds a milestone.
- `Ink.tsx`: a heading that goes from hairline to heavy. Used twice; keep it rare.
- Page changes: the project title travels into its case study (React `ViewTransition`, styled in `globals.css`). Browsers without support change page normally.
- Phones: `short:` styles a phone held sideways and `stack:` the one-column layout (both defined in `globals.css`). Case study diagrams become a vertical list (`DiagramSteps.tsx`); keep it in step with `Diagrams.tsx`.
- With reduced motion, everything is shown complete and still.

## Use of this repository

You are welcome to read the code and learn from it. The photographs, text, resume and case studies are mine, so please do not reuse them.

Sreehari S Kartha, Kochi
