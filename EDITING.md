# Editing this site

All the words, links and project details are in `src/content/`. Nothing in there affects the design, so you can edit it freely. You can do it by hand, or ask any AI tool.

## What is where

| To change | Open |
|---|---|
| Name, email, links, About text, degree, what you are looking for | `src/content/profile.ts` |
| Jobs, internships, hackathons, leadership, recognition, certificates, "Also built", coursework projects | `src/content/journey.ts` |
| Skills | `src/content/skills.ts` |
| "Results you can check" | `src/content/research.ts` |
| One project | its own file in `src/content/projects/` |
| The order of the projects | `src/content/projects/index.ts` |
| The resume | replace `public/Sreehari-S-Kartha-Resume.pdf`, keep the name |
| Photos and screenshots | `public/media/` |

## Nothing here needs a yearly edit

The site says "graduating 2028". It never mentions the year of study or the semester, so there is nothing to change until graduation. Then, in `profile.ts`:

1. change `graduated: false` to `graduated: true`
2. update `lookingFor` (the closing headline), for example to a full-time role
3. update `role`, which says "in training"
4. check `end` is the year you really graduated
5. replace the resume PDF

## Ask an AI to do it

**If the AI can open your folder** (Claude Code, Cursor, Codex, Copilot, Gemini CLI): open this folder in it and say what you want. It reads `AGENTS.md`, which has the rules.

> Add my new internship: [role] at [company], [dates]. I worked on [what].

> Add my new project [name]. The code is at [GitHub link] and the live site is [link]. Read the repository for the facts.

> I graduated. Update the site, and say I'm looking for a full-time ML role.

**If it is only a chat** (ChatGPT, Gemini, Claude on the web): attach the one file from the table above and write:

> This is a content file from my website. Add [what you want]. Keep the same format, don't change anything else, don't invent any facts, and give me back the whole file.

Then replace the file with the answer.

## When you change jobs

Update the entry in `journey.ts` (for example "Nov 2026 – present" becomes "Nov 2026 – Mar 2027"), then the "Working as" line in `profile.ts`, then the resume PDF.

## Edit on GitHub, with no tools and no subscription

This works from any computer or phone browser, with the free version of any AI.

1. Open the file on GitHub, for example `src/content/journey.ts`, and press the copy button ("Copy raw file").
2. Paste it into ChatGPT, Gemini or Claude with the message above, and copy the answer.
3. Back on GitHub, press the pencil ("Edit this file"), select everything, paste, and press **Commit changes**.
4. Wait about two minutes. Vercel checks the site and puts it online.

If the edit has a mistake, Vercel stops and the old site stays up. Open the failed deployment on vercel.com, copy the error, and give it to the AI with the file.

To undo a change: on vercel.com open the project, then Deployments, pick an older one, and choose **Instant Rollback**. Then fix the file too, so the next edit does not bring the mistake back.

## After any edit

```bash
npm run check
```

It finds typing mistakes, broken links, missing pictures and any mention of a semester. If it ends with "All good", the site is safe to publish. To see the site while you edit, run `npm run dev` and open http://localhost:3000.

## Add a project

1. Add its slug (its web address, such as `my-project`) to `ProjectSlug` in `src/content/projects/types.ts`.
2. Copy `src/content/projects/spacego.ts` to `my-project.ts`, rename the constant, and rewrite every field: the words, `colors` (different from the projects beside it), `status`, and the picture descriptions (`alt`). Remove `drawing`, `live` or `source` if they do not apply. If there is no live site or the code is private, say so in `noLiveNote` or `noSourceNote`.
3. Import it in `src/content/projects/index.ts` and put it in the list.
4. Save screenshots in `public/media/my-project/` as WebP (1600 x 1000 for a computer, 585 x 1266 for a phone).
5. Add the slug to the skills it uses in `src/content/skills.ts`.

`drawing` is the animated picture on the home page, with one mark for each real, counted thing. Leave it out if there is no such number, and the screenshot is shown larger instead.
