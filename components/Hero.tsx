"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Mail, MapPin } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";
import Magnetic from "./Magnetic";
import RoleRotator from "./RoleRotator";
import { profile, roles, stats } from "@/data/content";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const orbY = useTransform(scrollY, [0, 600], [0, 120]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pt-16"
    >
      {/* floating accent orb with scroll parallax */}
      <motion.div
        style={{ y: orbY }}
        className="pointer-events-none absolute -right-24 top-24 h-72 w-72 rounded-full bg-accent/20 blur-[100px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{ animation: "float-slow 8s ease-in-out infinite" }}
        />
      </motion.div>

      <motion.div
        className="mx-auto w-full max-w-5xl"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={item} className="mb-6 inline-flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span className="text-sm text-muted">
            Available for AI / ML opportunities
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl"
        >
          Hello, I&apos;m
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-2 flex min-h-[2.3em] items-start font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl"
        >
          <RoleRotator roles={roles} article />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted"
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-8 flex flex-wrap gap-4">
          <Magnetic>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition-transform hover:scale-[1.03]"
            >
              View Projects
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent"
            >
              <Mail size={16} /> Get in touch
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent"
            >
              <GithubIcon size={16} /> GitHub
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-text transition-colors hover:border-accent/50 hover:text-accent"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 flex items-center gap-2 text-sm text-faint"
        >
          <MapPin size={15} className="text-accent" />
          {profile.location}
        </motion.div>

        <motion.dl
          variants={item}
          className="mt-14 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="group bg-bg px-4 py-5 text-center transition-colors hover:bg-surface"
            >
              <dt className="font-display text-2xl font-bold text-text transition-all group-hover:scale-105 group-hover:text-accent sm:text-3xl">
                {s.value}
              </dt>
              <dd className="mt-1 text-xs text-muted">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>
    </section>
  );
}
