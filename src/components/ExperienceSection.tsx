import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Container, Reveal, SectionHeader } from "./lab";
import WorkVisual from "./WorkVisual";
import { experience, type WorkProject } from "@/data/site";

const ProjectCard = ({ project, index }: { project: WorkProject; index: number }) => {
  const [open, setOpen] = useState(false);
  const id = `work-project-${index}`;
  const [first, ...rest] = project.points;

  return (
    <article data-replay={project.visual ? 2400 : undefined} className="spot panel panel-hover flex w-full flex-col p-5 sm:p-6">
      {project.visual && <WorkVisual kind={project.visual} />}
      <div className="mb-4 flex items-start justify-between gap-4">
        <span className="font-mono text-xs text-signal">{String(index + 1).padStart(2, "0")}</span>
        {project.metric && (
          <span className="rounded-md border border-signal/25 bg-signal/[0.06] px-2 py-0.5 font-mono text-[11px] text-signal">
            {project.metric}
          </span>
        )}
      </div>
      <h4 className="font-display text-lg font-semibold leading-snug text-zinc-50 sm:text-xl">{project.title}</h4>

      <ul className="mt-4 space-y-2.5 text-[15px] leading-relaxed text-zinc-400">
        <li className="flex gap-3">
          <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden />
          {first}
        </li>
      </ul>
      {/* Remaining bullets stay in the HTML (for search engines) and expand on demand. */}
      <div
        id={id}
        className={`grid transition-all duration-300 ${
          open ? "mt-2.5 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <ul className="overflow-hidden text-[15px] leading-relaxed text-zinc-400">
          {rest.map((p) => (
            <li key={p.slice(0, 30)} className="flex gap-3 pb-2.5">
              <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden />
              {p}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-5">
        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
        {rest.length > 0 && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={id}
            className="mt-5 inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 transition-colors hover:text-signal"
          >
            {open ? "show less" : `show ${rest.length} more`}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
    </article>
  );
};

const ExperienceSection = () => (
  <section id="experience" className="border-t border-white/[0.06] py-24 md:py-32">
    <Container>
      <SectionHeader
        index="03"
        label="experience"
        title="Where I've put models into production."
        lede="Production ML for India's power-distribution sector: classification, OCR, clustering and the tooling to train it all reliably."
      />

      <ol className="relative space-y-16 border-l border-white/[0.08] pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              className="absolute -left-[29px] top-2 h-2.5 w-2.5 rounded-full bg-signal ring-4 ring-ink sm:-left-[45px]"
              aria-hidden
            />
            <Reveal>
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                  {job.logo && (
                    <span className="flex h-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white px-2.5 sm:h-12">
                      <img
                        src={job.logo}
                        alt={`${job.company} logo`}
                        loading="lazy"
                        className="h-8 w-auto max-w-[120px] object-contain sm:h-9"
                      />
                    </span>
                  )}
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-zinc-50">{job.role}</h3>
                    <p className="text-zinc-400">
                      {job.company}
                      {job.org && <span className="text-zinc-500"> · {job.org}</span>}
                    </p>
                  </div>
                </div>
                <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
                  {job.period}
                  {job.location && ` · ${job.location}`}
                </p>
              </div>
            </Reveal>

            {job.projects && (
              <div className="grid gap-4 md:grid-cols-2">
                {job.projects.map((p, i) => (
                  <Reveal key={p.title} delay={(i % 2) * 0.08} className="flex">
                    <ProjectCard project={p} index={i} />
                  </Reveal>
                ))}
              </div>
            )}

            {job.points && (
              <Reveal>
                <ul className="panel space-y-3 p-5 text-[15px] leading-relaxed text-zinc-400 sm:p-6">
                  {job.points.map((p) => (
                    <li key={p.slice(0, 30)} className="flex gap-3">
                      <span className="mt-[0.6em] h-1 w-1 shrink-0 rounded-full bg-zinc-500" aria-hidden />
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </li>
        ))}
      </ol>
    </Container>
  </section>
);

export default ExperienceSection;
