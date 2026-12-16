import type { Project } from "./types";

/** Source: resume and Sreehari's brief. Private repo, so no code was inspected
 * and no performance figure is published. */
export const buddy2trade: Project = {
  slug: "buddy2trade",
  title: "Buddy2Trade",
  category: "Personal AI/ML R&D · Quantitative research",
  tagline:
    "A personal research system for Indian equities that is built to doubt its own results.",
  colors: { bg: "#10291d", fg: "#eef4e6", pop: "#d5ec55" },
  drawing: {
    kind: "dots",
    count: 11000,
    suffix: "+",
    caption: "parameter variations tested. Each pass of light is one of the four data splits they had to face.",
  },
  year: "Ongoing",
  role: "Sole researcher and engineer",
  context: "Personal R&D project. Not a commercial platform and not investment advice.",
  status: {
    label: "In development",
    tone: "progress",
    detail:
      "Working, and in use as my own stock-analysis tool. Strategies are in paper trading, which is going well so far. Parts of the strategy catalogue are still specifications marked unvalidated.",
  },
  stack: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-learn",
    "SQLite",
    "Parquet",
    "Upstox REST API",
    "pytest",
    "Hypothesis",
    "JavaScript",
    "PowerShell",
  ],
  cover: { diagram: "b2t" },
  gallery: [],
  noLiveNote: "No public deployment. This is a personal research system.",
  noSourceNote: "Private repository. Source and implementation details are not public.",
  sections: [
    {
      id: "overview",
      title: "Overview",
      body: [
        "Buddy2Trade is my personal market-intelligence project for Indian equities. It pulls two decades of daily NSE data, scans a liquid universe of stocks, and tests structured trading strategies against realistic Indian costs before any idea is allowed near paper trading.",
        "The scope is deliberately narrow: NSE cash delivery. No intraday, no derivatives, no public users.",
      ],
    },
    {
      id: "problem",
      title: "The problem",
      body: [
        "Most retail strategy ideas are judged on a handful of good-looking charts. They ignore brokerage, STT, stamp duty and slippage, and they are tuned on the same history they are then tested on. The result looks profitable and usually is not.",
      ],
    },
    {
      id: "why",
      title: "Why I built it",
      body: [
        "I wanted to learn quantitative research properly, by owning every stage: data, features, costs, validation and the discipline to say a result is not good enough.",
      ],
    },
    {
      id: "users",
      title: "Who it is for",
      body: ["Me. It is a research tool for my own analysis, not a product offered to anyone."],
    },
    {
      id: "features",
      title: "What it does",
      list: [
        {
          title: "Data pipeline",
          body: "An end-to-end Python ETL pipeline ingests 20+ years of daily NSE time-series data through the Upstox REST API into SQLite and Parquet, with scheduled updates.",
        },
        {
          title: "Universe scans",
          body: "Automated scans across 200 to 500 liquid equities, so a strategy is tested on what could actually be traded.",
        },
        {
          title: "Cost-aware backtesting",
          body: "A backtesting engine that models Indian transaction costs: brokerage, STT, stamp duty and slippage.",
        },
        {
          title: "Validation before belief",
          body: "11,000+ parameter variations evaluated out of sample across four data splits, to limit overfitting.",
        },
        {
          title: "Paper-trading ledger",
          body: "A paper-trading ledger and a local dashboard, so the strategies that survive backtests are watched forward in time before anything else.",
        },
      ],
    },
    {
      id: "architecture",
      title: "Architecture",
      body: [
        "Ingest, store, scan, backtest, validate, paper-trade. Each stage writes its output to disk so the next can be re-run on its own, and the engine is covered by pytest unit tests and Hypothesis property-based tests that throw generated price series at it.",
      ],
    },
    {
      id: "role",
      title: "My role",
      body: ["Everything: research design, data engineering, the backtesting engine, its tests, and the evaluation method."],
    },
    {
      id: "decisions",
      title: "Challenges and decisions",
      list: [
        {
          title: "Overfitting",
          body: "With thousands of variations, something will always look good by chance. Results are only considered when they hold across four separate data splits.",
        },
        {
          title: "Costs first",
          body: "Costs are part of the engine, not an afterthought, because many small-edge strategies disappear once STT and slippage are counted.",
        },
        {
          title: "Correctness",
          body: "Property-based tests check the engine's invariants on generated data, catching edge cases a few hand-written examples would miss.",
        },
        {
          title: "Scope",
          body: "Delivery trades on NSE cash only. A narrow scope keeps the cost model and the data honest.",
        },
      ],
    },
    {
      id: "status",
      title: "Where it stands",
      body: [
        "The pipeline, the engine and the validation framework are built and working, and I use them as my own stock-analysis tool. Strategies are in paper trading, which is going well so far.",
        "Not every strategy in the catalogue has been coded or backtested, and several are still specifications marked unvalidated. Backtest results are not live results, and I do not publish performance figures until there is a longer forward record.",
      ],
    },
    {
      id: "next",
      title: "What I would do next",
      list: [
        { title: "Finish validation", body: "Work through the unvalidated specifications in the catalogue, coding and testing each one or dropping it." },
        { title: "A longer forward record", body: "Let paper trading run long enough to compare forward behaviour with the backtests." },
        { title: "ML on top, carefully", body: "Explore model-based signal ranking under the same split-based validation." },
      ],
    },
  ],
};
