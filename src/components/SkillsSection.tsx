import { Container, Reveal, SectionHeader } from "./lab";
import { skills } from "@/data/site";

const SkillsSection = () => (
  <section id="skills" className="border-t border-white/[0.06] py-24 md:py-32">
    <Container>
      <SectionHeader
        index="05"
        label="stack"
        title="The toolkit."
        lede="What I reach for, from training a model to serving it."
      />

      <Reveal>
        <div className="panel divide-y divide-white/[0.06]">
          {skills.map((s) => (
            <div
              key={s.group}
              className="grid gap-3 px-5 py-5 transition-colors hover:bg-white/[0.02] sm:px-7 md:grid-cols-[14rem_1fr] md:items-center md:gap-8"
            >
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">{s.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm text-zinc-200 transition-colors hover:border-signal/40 hover:text-zinc-50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Container>
  </section>
);

export default SkillsSection;
