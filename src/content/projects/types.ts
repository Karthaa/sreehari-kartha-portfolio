/**
 * The shape of a project. To add one: add its slug here, copy an existing
 * file in this folder, then list it in index.ts. EDITING.md has the steps.
 */
export type ProjectSlug = "buddy2trade" | "harvest-lens" | "spacego" | "kshetra-sannidhi";

export type Media = {
  /** A file in /public, such as "/media/spacego/home.webp". */
  src: string;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  caption?: string;
  /** "phone" shows it narrow. */
  frame?: "browser" | "phone";
  /** The picture's real size in pixels. */
  width: number;
  height: number;
};

export type Link = { label: string; href: string; note?: string };

export type Section = {
  id: string;
  title: string;
  body?: string[];
  list?: { title: string; body: string }[];
};

export type Project = {
  /** The page address: /work/<slug>. Changing it breaks old links. */
  slug: ProjectSlug;
  title: string;
  category: string;
  tagline: string;
  /** Background, text and highlight. Text must stay easy to read on the background. */
  colors: { bg: string; fg: string; pop: string };
  /**
   * The animated drawing on the home page: exactly one mark per real, counted
   * thing. Leave it out if the project has no such number. The kinds are
   * drawn in src/components/work/CountField.tsx.
   */
  drawing?: { kind: "dots" | "stalks" | "plans" | "lamps"; count: number; suffix?: string; caption: string };
  year: string;
  role: string;
  context?: string;
  status: { label: string; tone: "live" | "progress" | "private" | "archive"; detail: string };
  stack: string[];
  /** The main screenshot, or a drawn diagram for a project that cannot show one. */
  cover: Media | { diagram: "b2t" };
  gallery: Media[];
  /** Leave out `live` or `source` if there is none. No button is shown then. */
  live?: Link;
  source?: Link;
  noLiveNote?: string;
  noSourceNote?: string;
  /** The gallery appears after the section with the id "features". */
  sections: Section[];
};
