import type { Project } from "./types";

/** Source: github.com/Karthaa/kshetra-sannidhi (README, docs/). */
export const kshetraSannidhi: Project = {
  slug: "kshetra-sannidhi",
  title: "Kshetra Sannidhi",
  category: "Cultural knowledge platform · Research",
  tagline:
    "The sacred places of Kerala, recorded with their sources, in Malayalam and English.",
  colors: { bg: "#7a1c18", fg: "#fff1e0", pop: "#ffc247" },
  drawing: {
    kind: "lamps",
    count: 126,
    caption: "temples documented across Kerala. One lamp each.",
  },
  year: "2026",
  role: "Founder: research method, database, website, calendar engine and tests",
  status: {
    label: "Research preview",
    tone: "live",
    detail:
      "A working prototype. The live site reads from a database snapshot of 14 December 2026; contributions and staff sign-in are paused, and no record has had human editorial review yet.",
  },
  stack: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS 4",
    "Supabase (Postgres + RLS)",
    "Leaflet + OpenStreetMap",
    "astronomy-engine",
    "Python",
    "Playwright",
    "Vercel",
  ],
  cover: {
    src: "/media/kshetra/temple.webp",
    alt: "A Kshetra Sannidhi temple record for Guruvayoor Sree Krishna Swamy Temple, with a credited Wikimedia Commons photograph",
    frame: "browser",
    width: 1440,
    height: 900,
  },
  gallery: [
    { src: "/media/kshetra/home.webp", alt: "Kshetra Sannidhi home page with search and a photograph of Sree Padmanabhaswamy Temple", caption: "Home: search first, with a licensed and credited photograph.", frame: "browser", width: 1440, height: 900 },
    { src: "/media/kshetra/temple-evidence.webp", alt: "The evidence summary and at-a-glance panel on a temple record", caption: "Every statement carries an evidence label and links to its sources.", frame: "browser", width: 1440, height: 900 },
    { src: "/media/kshetra/calendar.webp", alt: "The Malayalam calendar for December 2026 with the day's star and tithi for Thrissur", caption: "A Malayalam calendar that shows its method, for a chosen place in Kerala.", frame: "browser", width: 1440, height: 900 },
    { src: "/media/kshetra/home-ml.webp", alt: "The home page in Malayalam", caption: "Every page exists in English and Malayalam.", frame: "browser", width: 1440, height: 900 },
    { src: "/media/kshetra/search.webp", alt: "Search results for bhagavathi grouped into temples and deities", caption: "Search that forgives spelling: Guruvayur and Guruvayoor both match.", frame: "browser", width: 1440, height: 900 },
    { src: "/media/kshetra/festivals.webp", alt: "The festivals page with a district filter", caption: "150 festivals, each saying whether its date is a pattern or confirmed.", frame: "browser", width: 1440, height: 900 },
    { src: "/media/kshetra/mobile-calendar.webp", alt: "The Malayalam calendar on a phone, in Malayalam", caption: "Designed for phones first, readable from 320 px up.", frame: "phone", width: 600, height: 1298 },
  ],
  live: {
    label: "Visit live project",
    href: "https://kshetra-sannidhi.vercel.app",
    note: "Research preview",
  },
  source: { label: "View source on GitHub", href: "https://github.com/Karthaa/kshetra-sannidhi" },
  sections: [
    {
      id: "overview",
      title: "Overview",
      body: [
        "Kshetra Sannidhi is a bilingual, source-backed record of Kerala's temples, kavus and sacred heritage. Each temple is a set of separate statements, and each statement shows the evidence behind it. Tradition and belief are marked apart from history.",
      ],
    },
    {
      id: "problem",
      title: "The problem",
      body: [
        "It started with a question at home: which day is Ekadasi this month? The wall calendar, a phone app and a forwarded message gave three answers. Temple names were spelt four ways, Malayalam names were missing, and timings were copied from site to site with no date or source.",
        "I reviewed six popular Malayalam calendar apps. None of them states how its dates are calculated, or for which place.",
      ],
    },
    {
      id: "why",
      title: "Why I built it",
      body: [
        "To build the thing I wished existed: a place where every statement about a temple shows its source, where Malayalam stands beside English instead of being translated away, and where gaps and disagreements are shown openly.",
      ],
    },
    {
      id: "users",
      title: "Who it is for",
      body: [
        "Devotees and visitors planning a visit, researchers and students of Kerala's heritage, and people who know a temple and want to contribute what they know.",
      ],
    },
    {
      id: "features",
      title: "What it does",
      list: [
        { title: "Evidence on every statement", body: "Labels: Verified, Source documented, Community submitted and Sources differ, plus a separate Tradition or belief marker. Software never marks anything Verified." },
        { title: "All 14 districts", body: "126 temples documented across every district, with district and deity pages and a clustered map." },
        { title: "Malayalam and English", body: "Every page in both languages, with names kept as the sources write them." },
        { title: "Forgiving search", body: "Search in either language; close spellings still match." },
        { title: "A calendar that shows its working", body: "Its own engine computes month, tithi and nakshatra for a chosen place, labelled 'calculated, confirm with the temple'." },
        { title: "Editorial workflow", body: "A contribution form with reference numbers and rate limits, and an editor's desk with staff sign-in and a review queue." },
      ],
    },
    {
      id: "architecture",
      title: "Architecture",
      body: [
        "Research rounds produce sources, quotes and ratings, which a repeatable Python import merges into Supabase Postgres with row-level security on every table. The import never deletes, never emits a Verified status, and downgrades statements without an accountable source. A Next.js 16 site reads it in both languages, alongside the panchangam engine and an OpenStreetMap extract.",
        "For the showcase, the site can run from a saved snapshot of the database, so it stays online while the database is paused.",
      ],
    },
    {
      id: "role",
      title: "My role",
      body: ["Founder. I built it end to end: the research method, the database, the website, the Malayalam calendar engine and the tests."],
    },
    {
      id: "decisions",
      title: "Challenges and decisions",
      list: [
        { title: "One correct date does not exist", body: "In 2026 Guruvayur Ekadasi was observed on 21 November while another common rule points to 20 November. So the calendar states its rule and its place." },
        { title: "Validated, not assumed", body: "The engine uses the Lahiri ayanamsa and Kerala's sankramam rule, and matched the Rashtriya Panchang for 2026–27: all 400 tithi endings and 390 nakshatra endings within one minute." },
        { title: "Honest coverage", body: "8,774 more places from OpenStreetMap are listed openly as not yet documented, instead of pretending the record is complete." },
        { title: "Tested", body: "TypeScript strict mode, ESLint, database security tests run as an anonymous visitor, and about 470 Playwright tests including accessibility checks." },
      ],
    },
    {
      id: "status",
      title: "Where it stands",
      body: [
        "A working prototype and research preview, not a finished product. The backend, contribution form and editor's desk are built; the database is paused, so the live site reads a snapshot from 14 December 2026.",
        "Records were compiled with AI assistance from cited sources and none has been reviewed by a human editor yet, so nothing is marked Verified. Only 23 of 126 records have a source-backed Malayalam name: that is where the next research round goes.",
      ],
    },
    {
      id: "outcome",
      title: "By the numbers",
      list: [
        { title: "126", body: "temples documented across all 14 districts" },
        { title: "816", body: "statements, each tied to its sources" },
        { title: "355", body: "sources catalogued with reliability ratings" },
        { title: "150", body: "festivals recorded, each with honest dating" },
      ],
    },
    {
      id: "next",
      title: "What comes next",
      list: [
        { title: "Human review", body: "Bring editors in so records can be reviewed and, where earned, marked Verified." },
        { title: "Malayalam sources", body: "Close the biggest gap: Malayalam names and sources." },
        { title: "Contributions back on", body: "Switch the database back on so readers can send what they know." },
      ],
    },
  ],
};
