import { GraduationCap, Languages as LangIcon, MapPin, ShieldCheck } from "lucide-react";
import Section from "./Section";
import Reveal from "./Reveal";
import { profile, education, languages } from "@/data/content";

export default function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="Turning models into systems">
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-4">
              <GraduationCap className="mb-2 text-accent" size={20} />
              <p className="font-medium text-text">{education.degree}</p>
              <p className="text-sm text-muted">{education.school}</p>
              <p className="mt-1 text-sm text-accent">
                {education.detail} · {education.date}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <ShieldCheck className="mb-2 text-accent" size={20} />
              <p className="font-medium text-text">Security background</p>
              <p className="text-sm text-muted">
                SOC operations, threat hunting & detection — complementing the AI work.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:col-span-2" delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <div className="mb-5 flex items-center gap-2 text-sm text-faint">
              <MapPin size={15} className="text-accent" />
              {profile.location}
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-text">
              <LangIcon size={16} className="text-accent" />
              Languages
            </div>
            <ul className="mt-4 space-y-3">
              {languages.map((l) => (
                <li key={l.name} className="flex items-baseline justify-between gap-3">
                  <span className="text-text">{l.name}</span>
                  <span className="text-right text-sm text-muted">{l.level}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
