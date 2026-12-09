import { ArrowUpRight, Github } from "lucide-react";
import { Container, Reveal, SectionHeader } from "./lab";
import { links, projects } from "@/data/site";

const ProjectsSection = () => (
  <section id="projects" className="border-t border-white/[0.06] py-24 md:py-32">
    <Container>
      <SectionHeader
        index="04"
        label="projects"
        title="Selected builds."
        lede="Research and side projects, from published medical-imaging work to full-stack apps."
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal
            key={p.title}
            delay={(i % 3) * 0.06}
            // Featured card is 2×2 on large screens so 1 featured + 5 cards fill a 3×3 grid exactly;
            // on 2-column tablets the last card stretches to avoid an orphan.
            className={
              p.featured
                ? "md:col-span-2 lg:row-span-2"
                : i === projects.length - 1
                  ? "md:col-span-2 lg:col-span-1"
                  : ""
            }
          >
            <a
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              className={`spot panel panel-hover group relative flex h-full flex-col overflow-hidden p-6 ${
                p.featured ? "md:p-8" : ""
              }`}
            >
              {p.featured && (
                <div
                  className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:linear-gradient(to_left,#000,transparent_70%)]"
                  aria-hidden
                />
              )}
              <div className="relative flex items-start justify-between gap-4">
                <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
                  <span className="text-signal">{String(i + 1).padStart(2, "0")}</span> · {p.tag}
                </span>
                <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-signal" />
              </div>

              <h3
                className={`relative mt-6 font-display font-semibold leading-snug text-zinc-50 ${
                  p.featured ? "text-2xl md:text-3xl" : "text-xl"
                }`}
              >
                {p.title}
              </h3>
              {p.badge && (
                <span className="relative mt-3 w-fit rounded-md border border-signal/25 bg-signal/[0.06] px-2 py-0.5 font-mono text-[11px] text-signal">
                  {p.badge}
                </span>
              )}
              <p
                className={`relative mt-3 leading-relaxed text-zinc-400 ${
                  p.featured ? "max-w-2xl text-base" : "text-[15px]"
                }`}
              >
                {p.blurb}
              </p>

              {p.pipeline && (
                <div
                  role="img"
                  className="relative mt-8 hidden items-center gap-3 font-mono text-[11px] text-zinc-400 sm:flex"
                  aria-label={`Model pipeline: ${p.pipeline.inputs.join(", ")}, ${p.pipeline.fuse}, ${p.pipeline.out}`}
                >
                  <div className="flex flex-col gap-1.5">
                    {p.pipeline.inputs.map((m) => (
                      <span key={m} className="rounded-md border border-white/10 bg-ink/80 px-2.5 py-1.5">
                        {m}
                      </span>
                    ))}
                  </div>
                  <span className="h-px w-8 bg-gradient-to-r from-white/10 to-signal/60" />
                  <span className="rounded-md border border-signal/40 bg-signal/[0.08] px-2.5 py-1.5 text-signal">
                    {p.pipeline.fuse}
                  </span>
                  <span className="h-px w-8 bg-gradient-to-r from-signal/60 to-white/10" />
                  <span className="rounded-md border border-white/10 bg-ink/80 px-2.5 py-1.5">{p.pipeline.out}</span>
                </div>
              )}

              <div className="relative mt-auto flex flex-wrap gap-1.5 pt-6">
                {p.tech.map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/5"
        >
          <Github className="h-4 w-4" /> More on GitHub
        </a>
      </Reveal>
    </Container>
  </section>
);

export default ProjectsSection;
