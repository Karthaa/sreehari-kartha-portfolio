import { research } from "./research";
import { education } from "./profile";

/** Experience and education, newest first. */
export const journey: {
  when: string;
  title: string;
  org: string;
  kind: "Experience" | "Education" | "Leadership" | "Hackathon" | "Research";
  body: string;
  link?: { label: string; href: string };
}[] = [
  {
    when: "Jan 2027",
    title: "Research paper at IIT Madras",
    org: "IRIS'27, International Research Conference on Computer Vision",
    kind: "Research",
    body: `${(research.paper.presented ? research.paper.done : research.paper.upcoming).journey} The model splits single-camera video into 3D objects that can be edited one at a time.`,
  },
  {
    when: "Nov 2026 – present",
    title: "AI Engineer Intern",
    org: "Orunbase",
    kind: "Experience",
    body: "Orunbase's first AI Engineer Intern, working in agentic development and selected to continue after the training period. I built SpaceGo, a workspace rental marketplace with an MCP server for AI assistants, by directing AI coding agents with tests and pull-request checks as guardrails. I also moved it from Vercel to Cloudflare Workers through Orunbase's Orun pipeline, where every merge deploys to stage, is smoke-tested, then goes to production.",
    link: { label: "Read the SpaceGo case study", href: "/work/spacego" },
  },
  {
    when: "Sep 2026",
    title: "Top 10 of 200+ teams",
    org: "Anavandi Hackathon, Munnar",
    kind: "Hackathon",
    body: "Built JanaSeva, a location-aware platform that helps people find public toilets and drinking water nearby and report problems with them.",
  },
  {
    when: "2025 & 2026",
    title: "RoboVerse Head",
    org: "Jain Future Summit",
    kind: "Leadership",
    body: "Led student volunteers, robotics demonstrations and event operations for the RoboVerse track, two years running.",
  },
  {
    when: "2025",
    title: "4th place, Team Error404",
    org: "Smart India Hackathon, internal round",
    kind: "Hackathon",
    body: "Built the AI Agricultural Dashboard: a crop-yield regression model and a Streamlit dashboard. I later rebuilt it from scratch as Harvest Lens.",
    link: { label: "Read the Harvest Lens case study", href: "/work/harvest-lens" },
  },
  // Built from `education` in profile.ts. Edit it there.
  {
    when: `${education.start} – ${education.end}${education.graduated ? "" : " (expected)"}`,
    title: education.degree,
    org: education.university,
    kind: "Education",
    body: `Coursework: ${education.coursework.join(", ")}.`,
  },
];

export const achievements = [
  {
    title: "4th place, Smart India Hackathon, internal round",
    detail: "Team Error404, AI Agricultural Dashboard",
  },
  {
    title: "RoboVerse Head, Jain Future Summit",
    detail: "2025 and 2026",
  },
  {
    title: "Top 10 of 200+ teams, Anavandi Hackathon, Munnar",
    detail: "JanaSeva, a location-aware sanitation and drinking-water platform",
  },
];

/** The photo beside the heading. */
export const journeyPhoto = {
  src: "/media/portrait/presenting.webp",
  alt: "Sreehari S Kartha standing in front of a projected web app during a presentation",
  caption: "Presenting a build in Kochi, April 2026",
  width: 1000,
  height: 950,
};

/** Exact names and issuers from the resume. */
export const certifications = [
  { name: "Building AI-Powered Search with Vector Search", issuer: "MongoDB" },
  { name: "GPT-3 for Developers – Intermediate", issuer: "OpenAI" },
  { name: "Machine Learning with Python", issuer: "IBM" },
  { name: "Deep Learning for Developers", issuer: "Sungkyunkwan University" },
  { name: "Evaluating Large Language Models", issuer: "Sungkyunkwan University" },
  { name: "Introduction to NLP", issuer: "Sungkyunkwan University" },
  { name: "Machine Learning Basics", issuer: "Sungkyunkwan University" },
];

/** Live builds without a case study, set large under the projects. */
export const alsoBuilt = [
  {
    name: "Volunteer Connect",
    note: "Volunteer platform with rotating QR check-in and verifiable certificates",
    href: "https://volunteer-connect.volunteer-connect.workers.dev",
  },
  {
    name: "CareShore",
    note: "International patient coordination for Kerala's hospitals",
    href: "https://careshore-kerala.vercel.app",
  },
];

/** Coursework and first attempts, set small. JanaSeva is left out on purpose: it is listed under `achievements`. */
export const earlyWork = [
  { name: "EcoCredit", note: "Recycling rewards app on MySQL, for DBMS coursework", href: "https://github.com/Karthaa/EcoCredit-DBMS-Project" },
  { name: "MicDropDetector", note: "Rates jokes and roasts with a language model. Built with team Kill.Switch", href: "https://github.com/Karthaa/MicDropDetector" },
  { name: "Nexus Summarizer", note: "Text summarizer", href: "https://github.com/Karthaa/-Nexus-Summarizer" },
  { name: "Heart disease prediction", note: "Predicts risk from medical measurements", href: "https://github.com/Karthaa/Heart-Disease-Prediction-App" },
  { name: "Fake news detector", note: "Classifies news articles, in a notebook", href: "https://github.com/Karthaa/Fakenewsdetector" },
];
