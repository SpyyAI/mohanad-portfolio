import { Briefcase } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="02 · Experience" title="Where I've worked">
      <div className="relative ml-3 border-l border-border pl-8">
        {experience.map((job, i) => (
          <Reveal key={job.role} delay={i * 0.08}>
            <div className="relative mb-10 last:mb-0">
              <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center rounded-full border border-accent/50 bg-bg">
                <span className="h-2 w-2 rounded-full bg-accent" />
              </span>
              <div className="rounded-xl border border-border bg-surface p-5 transition-colors hover:border-border-hover">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-text">
                    {job.role}
                  </h3>
                  <span className="chip">{job.period}</span>
                </div>
                <p className="mt-1 flex items-center gap-2 text-sm text-accent">
                  <Briefcase size={14} />
                  {job.org}
                </p>
                <ul className="mt-4 space-y-2">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
