import Section from "./Section";
import Reveal from "./Reveal";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="04 · Stack" title="Skills & tooling">
      <div className="grid gap-5 md:grid-cols-3">
        {skills.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-border bg-bg px-3 py-1.5 text-sm text-text transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
