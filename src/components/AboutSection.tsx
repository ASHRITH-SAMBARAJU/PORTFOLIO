import { Container, Reveal, SectionHeader } from "./lab";
import { about, profile } from "@/data/site";

const AboutSection = () => (
  <section id="about" className="py-24 md:py-32">
    <Container>
      <SectionHeader
        index="01"
        label="about"
        title={
          <>
            Building ML systems that <span className="text-signal">ship</span>, not just notebooks.
          </>
        }
      />

      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-zinc-300 md:text-lg">
          {about.paragraphs.map((p) => {
            // Bold the name wherever it appears, as in the original bio.
            const [before, ...rest] = p.split(profile.name);
            return (
              <p key={p.slice(0, 24)}>
                {before}
                {rest.length > 0 && <strong className="font-semibold text-zinc-50">{profile.name}</strong>}
                {rest.join(profile.name)}
              </p>
            );
          })}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="panel overflow-hidden">
            <div className="flex items-center gap-2 border-b border-white/[0.08] px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-signal/70" />
              <span className="ml-2 font-mono text-xs text-zinc-500">profile.yaml</span>
            </div>
            <dl className="divide-y divide-white/[0.06] font-mono text-[13px]">
              {about.facts.map((f) => (
                <div key={f.k} className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-3">
                  <dt className="text-zinc-500">{f.k}:</dt>
                  <dd className="text-zinc-200">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </Container>
  </section>
);

export default AboutSection;
