import type { CSSProperties } from "react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { restartViz, useReplay } from "@/hooks/useReplay";

export type VisualKind = "hpo" | "classify" | "ocr" | "cluster";

// Deterministic pseudo-random numbers, so server and client render identical markup.
const rng = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
};

const vars = (v: Record<string, string | number>) => v as CSSProperties;

/* ---------- Hyperparameter search: trials converge, best-so-far line draws ---------- */
const Hpo = () => {
  const r = rng(7);
  const trials = Array.from({ length: 22 }, (_, i) => {
    const trend = 0.85 - 0.6 * (1 - Math.exp(-i / 7));
    return { x: 18 + i * 13.5, loss: Math.max(0.12, trend + (r() - 0.35) * 0.32) };
  });
  // Higher loss plots higher up, so the best-so-far line steps downward as trials improve.
  const y = (l: number) => 104 - l * 92;
  let best = Infinity;
  let bestIdx = 0;
  const steps: string[] = [];
  trials.forEach((t, i) => {
    if (t.loss < best) {
      best = t.loss;
      bestIdx = i;
    }
    steps.push(`${i === 0 ? "M" : "L"}${t.x},${y(best).toFixed(1)}`, `L${t.x + 13.5},${y(best).toFixed(1)}`);
  });

  return (
    <svg viewBox="0 0 320 120" className="h-full w-full">
      {[30, 60, 90].map((gy) => (
        <line key={gy} x1="12" x2="312" y1={gy} y2={gy} stroke="rgb(255 255 255 / 0.05)" />
      ))}
      {trials.map((t, i) => (
        <circle
          key={i}
          data-step
          style={vars({ "--i": i * 0.6 })}
          cx={t.x}
          cy={y(t.loss)}
          r={i === bestIdx ? 4 : 2.4}
          fill={i === bestIdx ? "#BEF264" : "rgb(255 255 255 / 0.35)"}
        />
      ))}
      <path className="draw" style={vars({ "--len": 520 })} d={steps.join(" ")} fill="none" stroke="#BEF264" strokeWidth="1.5" />
      <text x="14" y="116" className="fill-zinc-500 font-mono text-[8px]">optuna · TPE + MedianPruner</text>
      <text data-step style={vars({ "--i": 14 })} x={trials[bestIdx].x - 6} y={y(trials[bestIdx].loss) + 14} className="fill-signal font-mono text-[8px]">
        best
      </text>
    </svg>
  );
};

/* ---------- Classifier: a meter frame and its top-3 predictions ---------- */
const Classify = () => {
  const preds = [
    { label: "make_117", p: 0.94 },
    { label: "make_042", p: 0.04 },
    { label: "make_009", p: 0.01 },
  ];
  return (
    <div className="flex h-full items-center gap-4 px-3">
      <div className="relative grid h-[92px] w-[92px] shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03]">
        <div className="h-[46px] w-[64px] rounded border border-white/15 bg-ink p-1.5">
          <div className="rounded-sm bg-white/[0.06] px-1 py-0.5 text-center font-mono text-[9px] tracking-widest text-zinc-300">04217</div>
          <div className="mt-1.5 flex gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 flex-1 rounded-sm bg-white/10" />
          </div>
        </div>
        <span data-step style={vars({ "--i": 0 })} className="absolute inset-1.5 rounded-md border-2 border-signal/80" />
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-ink px-1 font-mono text-[8px] text-zinc-500">
          qc: pass
        </span>
      </div>
      <ul className="flex-1 space-y-2.5 font-mono text-[10px]">
        {preds.map((d, i) => (
          <li key={d.label}>
            <div className="mb-1 flex justify-between text-zinc-400">
              <span className={i === 0 ? "text-zinc-100" : ""}>{d.label}</span>
              <span className={i === 0 ? "text-signal" : ""}>{d.p.toFixed(2)}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                data-bar
                style={vars({ "--w": `${Math.max(d.p * 100, 2)}%`, "--i": i + 2 })}
                className={`h-full rounded-full ${i === 0 ? "bg-signal" : "bg-white/30"}`}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

/* ---------- OCR: fields light up on a bill and flow into structured output ---------- */
const Ocr = () => {
  const fields = [
    { k: "consumer_no", v: "\"1102…\"", top: 14, left: 10, w: 46 },
    { k: "units", v: "342", top: 40, left: 52, w: 30 },
    { k: "tariff", v: "\"LT-I\"", top: 58, left: 10, w: 28 },
    { k: "amount", v: "2140.0", top: 78, left: 48, w: 36 },
  ];
  return (
    <div className="flex h-full items-center gap-3 px-3">
      <div className="relative h-[100px] w-[96px] shrink-0 rounded-md border border-white/10 bg-white/[0.03]">
        {[10, 24, 34, 50, 66, 74, 88].map((t, i) => (
          <span key={t} className="absolute left-[10%] h-[3px] rounded-full bg-white/10" style={{ top: `${t}%`, width: `${[70, 40, 60, 55, 35, 65, 45][i]}%` }} />
        ))}
        {fields.map((f, i) => (
          <span
            key={f.k}
            data-step
            style={vars({ "--i": i * 3, top: `${f.top}%`, left: `${f.left}%`, width: `${f.w}%` })}
            className="absolute h-[10px] -translate-y-1/3 rounded-sm border border-signal/80 bg-signal/10"
          />
        ))}
      </div>
      <pre className="flex-1 overflow-hidden font-mono text-[10px] leading-[1.55] text-zinc-500">
        <span className="text-zinc-600">{"{"}</span>
        {fields.map((f, i) => (
          <span key={f.k} data-step style={vars({ "--i": i * 3 + 1 })} className="block pl-3">
            <span className="text-zinc-400">{f.k}</span>: <span className="text-signal">{f.v}</span>
          </span>
        ))}
        <span className="text-zinc-600">{"}"}</span>
      </pre>
    </div>
  );
};

/* ---------- Clustering: scattered embeddings settle into clusters ---------- */
const Cluster = () => {
  const r = rng(42);
  const centers = [
    { x: 70, y: 52, c: "#BEF264" },
    { x: 165, y: 78, c: "rgb(255 255 255 / 0.75)" },
    { x: 250, y: 44, c: "rgb(161 161 170 / 0.8)" },
  ];
  const pts = Array.from({ length: 36 }, (_, i) => {
    const k = centers[i % 3];
    const a = r() * Math.PI * 2;
    const d = 4 + r() * 16;
    const x = k.x + Math.cos(a) * d;
    const y = k.y + Math.sin(a) * d * 0.8;
    // offset back to a random scattered start position
    return { x, y, c: k.c, dx: 12 + r() * 296 - x, dy: 10 + r() * 96 - y };
  });

  return (
    <svg viewBox="0 0 320 120" className="h-full w-full">
      {pts.map((p, i) => (
        <circle
          key={i}
          data-scatter
          style={vars({ "--dx": `${p.dx}px`, "--dy": `${p.dy}px`, "--i": i % 9 })}
          cx={p.x}
          cy={p.y}
          r="2.6"
          fill={p.c}
        />
      ))}
      {centers.map((k, i) => (
        <g key={i} data-step style={vars({ "--i": 12 + i })}>
          <circle cx={k.x} cy={k.y} r="26" fill="none" stroke={k.c} strokeOpacity="0.25" strokeDasharray="2 3" />
          <path d={`M${k.x - 4},${k.y} h8 M${k.x},${k.y - 4} v8`} stroke={k.c} strokeWidth="1.5" />
        </g>
      ))}
      <text x="14" y="116" className="fill-zinc-500 font-mono text-[8px]">DINOv2 embeddings · FAISS cosine</text>
    </svg>
  );
};

const VISUALS: Record<VisualKind, () => JSX.Element> = { hpo: Hpo, classify: Classify, ocr: Ocr, cluster: Cluster };

const WorkVisual = ({ kind }: { kind: VisualKind }) => {
  const [ref, on] = useInViewOnce<HTMLDivElement>();
  // Replays when the illustration itself is hovered or tapped (not the whole card,
  // so reading the card's text doesn't trigger it).
  useReplay(ref, (el) => on && restartViz(el));
  const Visual = VISUALS[kind];
  return (
    <div
      ref={ref}
      data-replay="2400"
      className={`viz relative mb-5 h-[132px] overflow-hidden rounded-xl border border-white/[0.06] bg-ink/60 ${on ? "is-on" : ""}`}
      aria-hidden
    >
      <div className="bg-grid absolute inset-0 opacity-50" />
      <div className="relative h-full">
        <Visual />
      </div>
    </div>
  );
};

export default WorkVisual;
