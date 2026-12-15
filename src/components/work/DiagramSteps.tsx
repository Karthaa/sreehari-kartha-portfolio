type Step = { title: string; sub: string };

const b2t: Step[] = [
  { title: "Upstox REST API", sub: "Daily NSE data" },
  { title: "Python ETL", sub: "Scheduled updates" },
  { title: "SQLite + Parquet", sub: "20+ years of history" },
  { title: "Universe scan", sub: "200–500 liquid stocks" },
  { title: "Backtest engine", sub: "Indian costs modelled, tested with pytest and Hypothesis" },
  { title: "Validation", sub: "4 out-of-sample splits" },
  { title: "Paper-trading ledger", sub: "Forward evaluation" },
];

/** The same diagram for phones: one column, read top to bottom, at full text size. */
export function DiagramSteps({ className = "" }: { className?: string }) {
  return (
    <figure className={className}>
      <ol>
        {b2t.map((s, i) => (
          <li key={s.title}>
            {i ? (
              <svg aria-hidden="true" viewBox="0 0 12 30" className="ml-6 h-8 w-3 text-leaf" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 0v27M1.5 22 6 27.5 10.5 22" />
              </svg>
            ) : null}
            <div className="border-2 border-leaf px-5 py-3.5">
              <p className="text-[1.25rem] font-bold leading-tight">{s.title}</p>
              <p className="dim mt-1 leading-snug">{s.sub}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="dim mt-4">Architecture diagram, not market data</figcaption>
    </figure>
  );
}
