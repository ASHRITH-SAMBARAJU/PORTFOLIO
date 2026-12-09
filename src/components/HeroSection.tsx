import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { Container } from "./lab";
import CountUp from "./CountUp";
import NeuralField from "./NeuralField";
import { links, profile, RESUME_PATH, skills, stats } from "@/data/site";
import { restartAnimations, useReplay } from "@/hooks/useReplay";
import { prefersReducedMotion } from "@/hooks/useInViewOnce";

/**
 * All phrases are stacked in one grid cell and stay mounted: the box is sized to the
 * longest phrase (no layout jump), the outgoing and incoming phrases cross at the same
 * time (never a blank gap), and nothing remounts (no late LCP candidates).
 * Under reduced motion it stays on the first phrase.
 */
const RotatingText = ({ words }: { words: string[] }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 3600);
    return () => clearInterval(t);
  }, [words.length]);

  const prev = (i - 1 + words.length) % words.length;
  return (
    <span className="relative inline-grid overflow-hidden align-bottom text-signal">
      {words.map((w, k) => (
        <span
          key={w}
          aria-hidden={k !== i || undefined}
          data-state={k === i ? "in" : k === prev ? "out" : "wait"}
          className="rotator-word col-start-1 row-start-1 whitespace-nowrap"
        >
          {w}
        </span>
      ))}
    </span>
  );
};

const socials = [
  { href: links.github, label: "GitHub", Icon: Github },
  { href: links.linkedin, label: "LinkedIn", Icon: Linkedin },
  { href: links.email, label: "Email", Icon: Mail },
];

const tickerItems = Array.from(
  new Set(
    skills
      .filter((s) => ["Deep Learning", "Computer Vision", "ML & Data", "MLOps & Cloud"].includes(s.group))
      .flatMap((s) => s.items),
  ),
);

// Hovering / tapping the portrait re-runs the scan sweep and the detection lock-on.
const PortraitFx = ({ children }: { children: ReactNode }) => {
  const ref = useRef<HTMLDivElement>(null);
  useReplay(ref, (el) => restartAnimations(el, ".scan-line, .detect-box"));
  return (
    <div ref={ref} className="relative overflow-hidden rounded-xl">
      {children}
    </div>
  );
};

const HeroSection = () => (
  <section id="top" className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
    {/* Backdrop: blueprint grid + soft accent glow */}
    <div className="bg-grid mask-fade pointer-events-none absolute inset-0" aria-hidden />
    <NeuralField className="mask-fade absolute inset-0 h-full w-full" />
    <div
      className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-signal/[0.07] blur-[120px]"
      aria-hidden
    />

    <Container className="relative">
      <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
        <div>
          <div
            style={{ animationDelay: "0ms" }}
            className="hero-in mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pl-2.5 pr-3.5 font-mono text-xs text-zinc-300"
          >
            <span className="h-2 w-2 rounded-full bg-signal shadow-[0_0_8px_rgb(190_242_100/0.7)]" aria-hidden />
            {profile.role} @ {profile.company}
          </div>

          {/* Hero uses CSS (not JS) entrance animations so the prerendered HTML paints before hydration.
              The large blocks use .hero-rise (no fade) so they're visible from the first paint and count for LCP. */}
          <h1 style={{ animationDelay: "50ms" }} className="hero-rise font-display text-[clamp(2.9rem,8vw,5.75rem)] font-semibold leading-[0.95] tracking-tight text-zinc-50"
          >
            Ashrith
            <br />
            Sambaraju<span className="text-signal">.</span>
          </h1>

          <p
            style={{ animationDelay: "150ms" }}
            className="hero-rise mt-7 font-display text-xl text-zinc-300 sm:text-2xl md:text-[1.7rem]"
          >
            I build <RotatingText words={profile.rotating} />
          </p>

          <p
            style={{ animationDelay: "220ms" }}
            className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg"
          >
            {profile.summary}
          </p>

          <div
            style={{ animationDelay: "300ms" }}
            className="hero-in mt-9 flex flex-wrap items-center gap-3"
          >
            {/* On phones the two buttons share one full-width row and the icons sit below. */}
            <div className="flex w-full gap-3 sm:w-auto">
              <a
                href="#experience"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-signal px-4 py-3 text-sm font-semibold text-ink transition-colors hover:bg-signal-dim sm:flex-none sm:px-5"
              >
                See my work <ArrowDown className="h-4 w-4" />
              </a>
              <a
                href={RESUME_PATH}
                download="Ashrith_Sambaraju_Resume.pdf"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/30 hover:bg-white/5 sm:flex-none sm:px-5"
              >
                <Download className="h-4 w-4" /> <span className="sm:hidden">Resume</span>
                <span className="hidden sm:inline">Download resume</span>
              </a>
            </div>
            <div className="-ml-2.5 flex items-center gap-1 sm:ml-1">
              {socials.map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-xl text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-50"
                >
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Portrait framed like a detection result */}
        <figure style={{ animationDelay: "100ms" }} className="hero-rise relative mx-auto w-full max-w-[300px] sm:max-w-[380px]"
        >
          <div data-replay="3000" className="panel relative overflow-hidden p-2">
            <div className="flex items-center justify-between px-2 pb-2 pt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-500">
              <span>inference · frame_001</span>
              <span className="flex items-center gap-1.5 text-signal">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-signal" /> live
              </span>
            </div>
            <PortraitFx>
              <picture>
                <source srcSet="/profile-portrait.webp" type="image/webp" />
                <img
                  src="/profile-portrait.jpg"
                  alt="Portrait of Ashrith Sambaraju"
                  width={420}
                  height={525}
                  // React 18 only passes the lowercase attribute through to the DOM.
                  {...{ fetchpriority: "high" }}
                  className="block aspect-[4/5] w-full object-cover"
                />
              </picture>
              {/* scanning line sweeps the frame, then the detection box locks on */}
              <div className="scan-line pointer-events-none absolute inset-x-0 top-0 h-24" aria-hidden />
              <div className="detect-box absolute left-[40%] top-[5.5%] h-[19%] w-[21%]" aria-hidden>
                <span className="absolute -top-px left-0 -translate-y-full whitespace-nowrap bg-signal px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                  ml_engineer · <CountUp value="0.98" duration={1600} replayDelay={1500} />
                </span>
                <span className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-signal" />
                <span className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-signal" />
                <span className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-signal" />
                <span className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-signal" />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-3 left-3 right-3 flex items-center justify-between font-mono text-[10px] text-zinc-300">
                <span>{profile.location}</span>
                <span>ResNet-18 · top-1</span>
              </figcaption>
            </PortraitFx>
          </div>
          <div className="absolute -right-3 -top-3 h-6 w-6 border-r border-t border-signal/50" aria-hidden />
          <div className="absolute -bottom-3 -left-3 h-6 w-6 border-b border-l border-signal/50" aria-hidden />
        </figure>
      </div>

      {/* Impact metrics */}
      <dl
        style={{ animationDelay: "450ms", gap: "1px" }}
        className="hero-in mt-20 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] lg:grid-cols-4"
      >
        {stats.map((s) => (
          <div key={s.label} className="spot bg-ink p-5 transition-colors hover:bg-panel sm:p-7">
            <dt className="sr-only">{s.label}</dt>
            <dd>
              <span className="block font-display text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
                <CountUp value={s.value} />
              </span>
              <span className="mt-2 block text-xs leading-snug text-zinc-500 sm:text-sm">{s.label}</span>
            </dd>
          </div>
        ))}
      </dl>

      {/* Endless tool ticker (duplicated list so the loop is seamless) */}
      <div
        className="marquee relative mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]"
        aria-label="Tools I use"
      >
        {/* trailing padding on each item (not flex gap) keeps the -50% loop seamless */}
        <ul className="marquee-track flex w-max">
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= tickerItems.length || undefined}
              className="flex items-center gap-3 whitespace-nowrap pr-6 font-mono text-xs text-zinc-500"
            >
              <span className="h-1 w-1 rounded-full bg-signal/60" />
              {t}
            </li>
          ))}
        </ul>
      </div>

      <a
        href="#about"
        className="mx-auto mt-10 flex w-fit items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-600 transition-colors hover:text-zinc-300"
      >
        scroll <ArrowUpRight className="h-3 w-3 rotate-[135deg]" />
      </a>
    </Container>
  </section>
);

export default HeroSection;
