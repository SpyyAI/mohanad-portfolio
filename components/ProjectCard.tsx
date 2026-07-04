"use client";

import { useRef } from "react";
import { Trophy } from "lucide-react";
import ProjectMedia from "./ProjectMedia";
import type { Project } from "@/data/content";

export default function ProjectCard({ project }: { project: Project }) {
  const ref = useRef<HTMLElement>(null);

  // Cursor spotlight: expose pointer position as CSS vars for .card::before
  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const medalColor =
    project.medal === "gold"
      ? "text-yellow-400"
      : project.medal === "silver"
        ? "text-slate-300"
        : "text-accent";

  return (
    <article
      ref={ref}
      onMouseMove={handleMove}
      className={`card group flex h-full flex-col p-6 ${
        project.featured ? "sm:col-span-2" : ""
      }`}
    >
      {project.media && (
        <ProjectMedia media={project.media} title={project.name} />
      )}

      {project.award && (
        <div className="mb-4 flex items-start gap-2">
          <Trophy size={16} className={`mt-0.5 shrink-0 ${medalColor}`} />
          <span className={`text-xs font-semibold ${medalColor}`}>
            {project.award}
          </span>
        </div>
      )}

      <h3 className="font-display text-xl font-bold text-text">
        {project.name}
      </h3>
      <p className="mt-1 text-sm font-medium text-accent">{project.subtitle}</p>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.metrics && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.metrics.map((m) => (
            <span
              key={m}
              className="rounded-md bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent"
            >
              {m}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
        {project.tags.map((t) => (
          <span key={t} className="tag">
            {t}
          </span>
        ))}
      </div>
    </article>
  );
}
