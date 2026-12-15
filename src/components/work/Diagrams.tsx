import { useId } from "react";
/**
 * Graphic treatments for projects without public screenshots. They show
 * structure only, and say so, so they can't be mistaken for real output.
 */

type Node = { x: number; y: number; w: number; h: number; title: string; sub?: string; accent?: boolean };

function Box({ n, color }: { n: Node; color: string }) {
  return (
    <g>
      <rect
        x={n.x}
        y={n.y}
        width={n.w}
        height={n.h}
        rx="0"
        fill={n.accent ? color : "var(--bg)"}
        fillOpacity={n.accent ? 0.12 : 1}
        stroke={n.accent ? color : "color-mix(in srgb, var(--fg) 45%, transparent)"}
      />
      <text x={n.x + 14} y={n.y + 26} fill="var(--fg)" fontSize="15" fontFamily="var(--font-anek), sans-serif">
        {n.title}
      </text>
      {n.sub ? (
        <text x={n.x + 14} y={n.y + 46} fill="var(--dim)" fontSize="12" fontFamily="var(--font-anek), sans-serif">
          {n.sub}
        </text>
      ) : null}
    </g>
  );
}

function Wire({ d, color, marker }: { d: string; color: string; marker: string }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth="1.25"
      markerEnd={`url(#${marker})`}
    />
  );
}

export function B2TDiagram({ color = "#ff5a1f", className = "" }: { color?: string; className?: string }) {
  const uid = useId().replace(/:/g, "");
  const ids = { t: `${uid}-t`, d: `${uid}-d`, arrow: `${uid}-arrow`, grid: `${uid}-grid` };
  const n: Record<string, Node> = {
    api: { x: 40, y: 60, w: 200, h: 62, title: "Upstox REST API", sub: "Daily NSE data" },
    etl: { x: 300, y: 60, w: 200, h: 62, title: "Python ETL", sub: "Scheduled updates" },
    store: { x: 560, y: 60, w: 200, h: 62, title: "SQLite + Parquet", sub: "20+ years of history" },
    scan: { x: 40, y: 210, w: 200, h: 62, title: "Universe scan", sub: "200–500 liquid stocks" },
    bt: { x: 300, y: 210, w: 200, h: 62, title: "Backtest engine", sub: "Indian costs modelled", accent: true },
    val: { x: 560, y: 210, w: 200, h: 62, title: "Validation", sub: "4 out-of-sample splits" },
    paper: { x: 560, y: 360, w: 200, h: 62, title: "Paper-trading ledger", sub: "Forward evaluation" },
    tests: { x: 300, y: 360, w: 200, h: 62, title: "pytest + Hypothesis", sub: "Property-based tests" },
  };
  return (
    <svg viewBox="0 0 800 480" role="img" aria-labelledby={`${ids.t} ${ids.d}`} className={`${className}`}>
      <title id={ids.t}>Buddy2Trade architecture</title>
      <desc id={ids.d}>
        Daily NSE data flows from the Upstox REST API through a Python ETL pipeline into SQLite and Parquet, then to a universe
        scan, a backtest engine with Indian transaction costs, out-of-sample validation across four splits, and a paper-trading
        ledger. The engine is tested with pytest and Hypothesis. This is a diagram, not market data.
      </desc>
      <defs>
        <marker id={ids.arrow} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill={color} />
        </marker>
        <pattern id={ids.grid} width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="color-mix(in srgb, var(--fg) 8%, transparent)" />
        </pattern>
      </defs>
      <rect width="800" height="480" fill={`url(#${ids.grid})`} />
      <Wire d="M 240 91 L 296 91" color={color} marker={ids.arrow} />
      <Wire d="M 500 91 L 556 91" color={color} marker={ids.arrow} />
      <Wire d="M 660 122 C 660 170, 140 160, 140 206" color={color} marker={ids.arrow} />
      <Wire d="M 240 241 L 296 241" color={color} marker={ids.arrow} />
      <Wire d="M 500 241 L 556 241" color={color} marker={ids.arrow} />
      <Wire d="M 660 272 L 660 356" color={color} marker={ids.arrow} />
      <path d="M 400 356 L 400 276" stroke="color-mix(in srgb, var(--fg) 45%, transparent)" strokeDasharray="3 5" fill="none" />
      {Object.values(n).map((node) => (
        <Box key={node.title} n={node} color={color} />
      ))}
      <text x="40" y="455" fill="var(--dim)" fontSize="12" fontFamily="var(--font-anek), sans-serif">
        Architecture diagram, not market data
      </text>
    </svg>
  );
}
