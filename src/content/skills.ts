import type { ProjectSlug } from "./projects/types";

/**
 * `evidence` lists the projects on this site that really use the skill, by
 * slug. The more there are, the heavier the word is set. No evidence is fine:
 * the word is set light, in its own row at the end.
 */
export const skillGroups: {
  title: string;
  note: string;
  items: { name: string; evidence?: ProjectSlug[] }[];
}[] = [
  {
    title: "Machine learning",
    note: "Models, features and honest evaluation",
    items: [
      { name: "Python", evidence: ["buddy2trade", "harvest-lens", "kshetra-sannidhi"] },
      { name: "Scikit-learn", evidence: ["buddy2trade", "harvest-lens"] },
      { name: "Pandas", evidence: ["buddy2trade", "harvest-lens"] },
      { name: "NumPy", evidence: ["buddy2trade", "harvest-lens"] },
      { name: "Feature engineering", evidence: ["harvest-lens"] },
      { name: "TensorFlow" },
      { name: "PyTorch" },
      { name: "Deep learning" },
      { name: "NLP" },
      { name: "Computer vision" },
    ],
  },
  {
    title: "Generative AI",
    note: "LLMs as tools, not magic",
    items: [
      { name: "MCP servers", evidence: ["spacego"] },
      { name: "Tool calling", evidence: ["spacego"] },
      { name: "LLM integration", evidence: ["spacego"] },
      { name: "RAG" },
      { name: "Vector search" },
      { name: "LangChain" },
      { name: "Hugging Face Transformers" },
    ],
  },
  {
    title: "Data",
    note: "Pipelines that can be re-run",
    items: [
      { name: "ETL pipelines", evidence: ["buddy2trade", "kshetra-sannidhi"] },
      { name: "Time-series data", evidence: ["buddy2trade", "harvest-lens"] },
      { name: "PostgreSQL", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "PostGIS", evidence: ["spacego"] },
      { name: "Supabase", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "SQLite", evidence: ["buddy2trade"] },
      { name: "Parquet", evidence: ["buddy2trade"] },
      { name: "SQL", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "MySQL" },
      { name: "MongoDB" },
    ],
  },
  {
    title: "Product engineering",
    note: "Shipping it, testing it, keeping it safe",
    items: [
      { name: "TypeScript", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "Next.js", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "React", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "Tailwind CSS", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "Streamlit" },
      { name: "Playwright", evidence: ["spacego", "kshetra-sannidhi"] },
      { name: "pytest + Hypothesis", evidence: ["buddy2trade"] },
      { name: "GitHub Actions", evidence: ["harvest-lens", "spacego"] },
      { name: "Cloudflare Workers", evidence: ["spacego"] },
      { name: "Vercel", evidence: ["harvest-lens", "kshetra-sannidhi"] },
      { name: "FastAPI" },
      { name: "Flask" },
      { name: "Docker" },
      { name: "Java" },
    ],
  },
];
