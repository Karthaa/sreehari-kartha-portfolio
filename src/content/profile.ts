/**
 * Who Sreehari is, and what they are looking for. This is the file that
 * changes most. Everything here shows on the site exactly as written.
 */

export const education = {
  degree: "B.Tech, Computer Science and Engineering (AI & ML)",
  shortDegree: "B.Tech CSE (AI & ML)",
  university: "Jain (Deemed-to-be University), Kochi",
  start: 2024,
  end: 2028,
  /** Change to true after graduating. The wording updates everywhere. Never add a year of study or a semester. */
  graduated: false,
  coursework: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "Data Structures and Algorithms", "DBMS"],
};

/** The closing section of the home page. Change it when the goal changes. */
export const lookingFor = {
  headline: "Open to AI/ML opportunities",
  text: "AI and ML, data science or generative AI. I can join immediately for the right role. I'm also glad to talk research or compare notes on a build.",
  short: "AI/ML, data science and GenAI roles",
};

export const site = {
  /** Exact name. No full stop, no other spelling. */
  name: "Sreehari S Kartha",
  firstName: "Sreehari",
  lastName: "S Kartha",
  /** In the browser tab and the first line of the site. */
  role: "AI and ML engineer in training",
  /** The rest of that first line. */
  intro: "I build research pipelines, models and products, and I show the working.",
  location: "Kochi, Kerala, India",
  /** The public address, without a slash at the end. Change it here if the site moves. */
  url: "https://sreehariskartha.vercel.app",
  /** Proves to Google Search Console that the site is Sreehari's. Keep it. */
  googleVerification: "YHXHqAQDs87n-PtUJoiVZfe08-vN5uQU424jHoJ3gg8",
  /** Other ways people write the name, so search engines connect them. Not shown on the page. */
  alsoKnownAs: ["Sreehari Kartha", "ശ്രീഹരി"],
  /** Shown by Google and in link previews. */
  description:
    "Sreehari S Kartha builds research pipelines, applied ML and full-stack products. B.Tech CSE (AI & ML) at Jain University, Kochi.",
  /** In /public. Replace the file and keep its name to update it. */
  resume: "/Sreehari-S-Kartha-Resume.pdf",
  contact: {
    email: "sreehariskartha123@gmail.com",
    github: "https://github.com/Karthaa",
    linkedin: "https://linkedin.com/in/sreehariskartha",
  },
} as const;

export const about = {
  lede: `I ${education.graduated ? "studied" : "study"} Computer Science (AI & ML) at Jain University, Kochi, and I build the whole path from raw data to something a person can use.`,
  paragraphs: [
    "My work sits where research meets product. On one side: time-series pipelines, backtests, validation splits and regression models. On the other: databases with real security rules, deploy pipelines, and interfaces in two languages.",
    "What ties it together is a habit of showing the working. Strategies stay marked unvalidated until they are. Calendar dates say how they were calculated. Listings carry a badge only when a check was actually recorded.",
  ],
  facts: [
    education.graduated
      ? { k: "Studied", v: `${education.shortDegree}, class of ${education.end}` }
      : { k: "Studying", v: `${education.shortDegree}, graduating ${education.end}` },
    { k: "Based in", v: "Kochi, Kerala" },
    { k: "Working as", v: "AI Engineer Intern, Orunbase" },
    { k: "Open to", v: lookingFor.short },
  ],
};
