import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";
import Magnetic from "./Magnetic";
import Reveal from "./Reveal";
import { profile } from "@/data/content";

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-border">
      <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:py-28">
        <Reveal>
          <div className="mb-3 flex items-center gap-3">
            <span className="h-px w-8 bg-accent/60" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
              06 · Contact
            </span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-text sm:text-5xl">
            Let&apos;s build something <span className="text-gradient">intelligent</span>.
          </h2>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Open to AI / ML engineering roles and research collaborations. The
            fastest way to reach me is email.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Magnetic strength={5} className="block">
              <a
                href={`mailto:${profile.email}`}
                className="card group flex items-center justify-between p-5"
              >
                <span className="flex items-center gap-3">
                  <Mail size={20} className="text-accent" />
                  <span>
                    <span className="block text-xs text-faint">Email</span>
                    <span className="text-sm text-text">{profile.email}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-faint transition-colors group-hover:text-accent"
                />
              </a>
            </Magnetic>

            <Magnetic strength={5} className="block">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="card group flex items-center justify-between p-5"
              >
                <span className="flex items-center gap-3">
                  <span className="text-accent"><GithubIcon size={20} /></span>
                  <span>
                    <span className="block text-xs text-faint">GitHub</span>
                    <span className="text-sm text-text">@{profile.githubHandle}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-faint transition-colors group-hover:text-accent"
                />
              </a>
            </Magnetic>

            <Magnetic strength={5} className="block">
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="card group flex items-center justify-between p-5"
              >
                <span className="flex items-center gap-3">
                  <span className="text-accent"><LinkedinIcon size={20} /></span>
                  <span>
                    <span className="block text-xs text-faint">LinkedIn</span>
                    <span className="text-sm text-text">@{profile.linkedinHandle}</span>
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-faint transition-colors group-hover:text-accent"
                />
              </a>
            </Magnetic>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-sm text-faint sm:flex-row sm:items-center">
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-accent" />
              {profile.location}
            </span>
            <span>
              © {new Date().getFullYear()} {profile.name}. Built with Next.js &
              Tailwind.
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
