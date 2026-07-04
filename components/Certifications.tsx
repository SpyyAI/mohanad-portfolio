import { BadgeCheck } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { certifications } from "@/data/content";

export default function Certifications() {
  return (
    <Section id="certifications" eyebrow="05 · Credentials" title="Certifications">
      <div className="grid gap-5 md:grid-cols-3">
        {certifications.map((group, i) => (
          <Reveal key={group.label} delay={i * 0.08}>
            <div className="h-full rounded-2xl border border-border bg-surface p-6">
              <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {group.label}
              </h3>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-muted">
                    <BadgeCheck size={16} className="mt-0.5 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
