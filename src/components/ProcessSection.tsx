import { useRef, type CSSProperties } from "react";
import { Activity, Boxes, Database, Rocket, SlidersHorizontal } from "lucide-react";
import { Container, Reveal, SectionHeader } from "./lab";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { restartViz, useReplay } from "@/hooks/useReplay";

const stages = [
  {
    Icon: Database,
    title: "Curate",
    text: "Deduplication, cross-split leakage checks and OpenCV quality gates before anything trains.",
    tools: "OpenCV · Pandas",
  },
  {
    Icon: Boxes,
    title: "Train",
    text: "ResNet, YOLO and DINOv2 in PyTorch with resumable runs and checkpoint recovery.",
    tools: "PyTorch",
  },
  {
    Icon: SlidersHorizontal,
    title: "Tune",
    text: "Optuna TPE search with pruning, plus Claude-assisted protocol screening.",
    tools: "Optuna · Claude API",
  },
  {
    Icon: Rocket,
    title: "Ship",
    text: "Containerised inference on AWS Lambda via ECR and API Gateway.",
    tools: "Docker · AWS",
  },
  {
    Icon: Activity,
    title: "Observe",
    text: "Live dashboards for experiments, resource usage and model comparisons.",
    tools: "FastAPI · React",
  },
];

// Illustrative run log, revealed line by line. Deliberately generic (titled example-run,
// no class count) so it isn't mistaken for the real meter-classifier results.
const log: { text: string; tone?: "cmd" | "ok" | "dim" }[] = [
  { text: "$ python train.py --model resnet18 --epochs 30", tone: "cmd" },
  { text: "[data]   leakage check ✓  duplicates across splits: 0", tone: "dim" },
  { text: "[optuna] trial 23/40 pruned · best lr=3.2e-4", tone: "dim" },
  { text: "epoch 01/30  loss 2.913  val_acc 0.412" },
  { text: "epoch 10/30  loss 0.684  val_acc 0.861" },
  { text: "epoch 30/30  loss 0.201  val_acc 0.940 ✓", tone: "ok" },
  { text: "[ship]   docker build → ecr push → lambda update ✓", tone: "ok" },
  { text: "[serve]  top-3 inference live" },
];

const toneClass = { cmd: "text-zinc-100", ok: "text-signal", dim: "text-zinc-500" } as const;

const vars = (v: Record<string, string | number>) => v as CSSProperties;

// Smooth-looking curves for the metrics chart.
const curve = (fn: (t: number) => number) =>
  Array.from({ length: 31 }, (_, i) => {
    const t = i / 30;
    return `${i === 0 ? "M" : "L"}${(24 + t * 280).toFixed(1)},${fn(t).toFixed(1)}`;
  }).join(" ");
// SVG y grows downward: loss starts near the top and falls; accuracy starts low and rises.
const lossPath = curve((t) => 140 - 112 * Math.exp(-4.2 * t) + Math.sin(t * 40) * 2.5 * (1 - t));
const accPath = curve((t) => 140 - 108 * (1 - Math.exp(-3.6 * t)) + Math.cos(t * 33) * 2 * (1 - t));

const ProcessSection = () => {
  const [ref, on] = useInViewOnce<HTMLDivElement>();
  // The chart redraws when hovered or tapped. The log plays once: blanking text while
  // someone is reading it is more annoying than delightful.
  const chartRef = useRef<HTMLDivElement>(null);
  useReplay(chartRef, (el) => on && restartViz(el));

  return (
    <section id="process" className="border-t border-white/[0.06] py-24 md:py-32">
      <Container>
        <SectionHeader
          index="02"
          label="process"
          title={
            <>
              From raw data to a model <span className="text-signal">in production</span>.
            </>
          }
          lede="The loop I run on every ML project, from first dataset to live endpoint."
        />

        {/* Pipeline */}
        <div>
          {/* Rail above the stages: one node per column, with packets flowing left to right */}
          <div className="relative mb-4 hidden h-6 lg:block" aria-hidden>
            <div className="absolute left-[10%] right-[10%] top-1/2 h-px bg-gradient-to-r from-white/10 via-white/20 to-white/10">
              {[0, 1.07, 2.13].map((d) => (
                <span
                  key={d}
                  className="flow-dot absolute top-1/2 h-1.5 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-transparent via-signal to-transparent"
                  style={{ animationDelay: `${d}s` }}
                />
              ))}
            </div>
            <div className="relative grid h-full grid-cols-5 gap-4">
              {stages.map((s) => (
                <span key={s.title} className="flex items-center justify-center">
                  <span className="h-2.5 w-2.5 rounded-full border border-signal/60 bg-ink" />
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {stages.map(({ Icon, title, text, tools }, i) => (
              <Reveal key={title} delay={i * 0.08} className="flex">
                <article className="spot panel panel-hover group relative flex w-full flex-col p-5">
                  <div className="flex items-center justify-between">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-ink text-zinc-300 transition-colors group-hover:border-signal/50 group-hover:text-signal">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-[11px] text-zinc-600">stage_0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-zinc-50">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
                  <p className="mt-auto pt-4 font-mono text-[11px] text-zinc-500">{tools}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Run log + metrics */}
        <div ref={ref} className={`viz mt-6 grid gap-4 lg:grid-cols-[1.25fr_1fr] ${on ? "is-on" : ""}`}>
          <div className="panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
              <span className="ml-2 font-mono text-xs text-zinc-500">~/example-run · train.log</span>
            </div>
            <div className="overflow-x-auto p-4 sm:p-5" aria-label="Example training run log">
              {log.map((l, i) => (
                <p
                  key={l.text}
                  data-step
                  style={vars({ "--i": i * 5 })}
                  className={`whitespace-pre-wrap break-words font-mono text-[11px] leading-6 sm:whitespace-pre sm:text-[13px] sm:leading-7 ${l.tone ? toneClass[l.tone] : "text-zinc-300"} ${
                    i === log.length - 1 ? "caret" : ""
                  }`}
                >
                  {l.text}
                </p>
              ))}
            </div>
          </div>

          <div ref={chartRef} data-replay="2200" className="panel flex flex-col p-4 sm:p-5">
            <div className="flex items-center justify-between font-mono text-xs">
              <span className="text-zinc-500">metrics / epoch</span>
              <span className="flex gap-4">
                <span className="flex items-center gap-1.5 text-zinc-400">
                  <span className="h-0.5 w-3 bg-white/60" /> train_loss
                </span>
                <span className="flex items-center gap-1.5 text-signal">
                  <span className="h-0.5 w-3 bg-signal" /> val_acc
                </span>
              </span>
            </div>
            <svg viewBox="0 0 320 160" className="mt-3 w-full flex-1" role="img" aria-label="Training loss falling and validation accuracy rising to 0.94">
              {[30, 60, 90, 120].map((y) => (
                <line key={y} x1="24" x2="304" y1={y} y2={y} stroke="rgb(255 255 255 / 0.05)" />
              ))}
              <line x1="24" x2="304" y1="32" y2="32" stroke="#BEF264" strokeOpacity="0.25" strokeDasharray="3 4" />
              <text x="28" y="26" className="fill-signal font-mono text-[9px]">val_acc 0.94</text>
              <path className="draw" style={vars({ "--len": 420 })} d={lossPath} fill="none" stroke="rgb(255 255 255 / 0.6)" strokeWidth="1.5" />
              <path className="draw" style={vars({ "--len": 420 })} d={accPath} fill="none" stroke="#BEF264" strokeWidth="2" />
              <text x="24" y="156" className="fill-zinc-600 font-mono text-[9px]">0</text>
              <text x="304" y="156" textAnchor="end" className="fill-zinc-600 font-mono text-[9px]">30</text>
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ProcessSection;
