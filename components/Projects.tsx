import Section from "./Section";
import Reveal from "./Reveal";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/content";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="03 · Projects" title="Selected work">
      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal
            key={p.name}
            delay={(i % 2) * 0.08}
            className={p.featured ? "sm:col-span-2" : ""}
          >
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
