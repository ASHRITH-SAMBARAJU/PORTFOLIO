import { ArrowUpRight, BookOpen, FileText } from "lucide-react";
import { Container, Reveal, SectionHeader } from "./lab";
import { certificateHref, certificates, publication } from "@/data/site";

const PublicationsCertifications = () => (
  <section id="research" className="border-t border-white/[0.06] py-24 md:py-32">
    <Container>
      <SectionHeader index="06" label="research & credentials" title="Published work and certifications." />

      <Reveal>
        <article className="panel relative overflow-hidden p-6 sm:p-10">
          <div
            className="bg-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_65%)]"
            aria-hidden
          />
          <div className="relative grid gap-8 md:grid-cols-[auto_1fr] md:gap-10">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-signal/30 bg-signal/[0.08] text-signal">
              <BookOpen className="h-6 w-6" />
            </span>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
                {publication.role} · {publication.year}
              </p>
              <h3 className="mt-3 max-w-3xl font-display text-2xl font-semibold leading-snug text-zinc-50 md:text-3xl">
                {publication.title}
              </h3>
              <p className="mt-3 text-zinc-400">{publication.venue}</p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={publication.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-signal px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-signal-dim"
                >
                  Read the paper <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={`https://doi.org/${publication.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-zinc-400 underline decoration-white/20 underline-offset-4 transition-colors hover:text-zinc-100"
                >
                  DOI: {publication.doi}
                </a>
              </div>
            </div>
          </div>
        </article>
      </Reveal>

      <Reveal className="mt-14">
        <h3 className="label mb-5">certificates · {certificates.length}</h3>
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] sm:grid-cols-2">
          {certificates.map((c) => (
            <li key={c.file} className="bg-ink">
              <a
                href={certificateHref(c.file)}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 px-5 py-4 transition-colors hover:bg-white/[0.03]"
              >
                <FileText className="h-4 w-4 shrink-0 text-zinc-600 transition-colors group-hover:text-signal" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium text-zinc-200">{c.title}</span>
                  <span className="block truncate text-sm text-zinc-500">{c.issuer}</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-600 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-200" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Container>
  </section>
);

export default PublicationsCertifications;
