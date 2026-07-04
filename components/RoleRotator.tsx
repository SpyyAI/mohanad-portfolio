"use client";

import { useEffect, useState } from "react";

// Timings measured from faisaldawood.link's hero (MutationObserver, ~45s sample):
// type ~102ms/char, hold ~2.2s, delete ~77ms/char, ~180ms gap before next role.
const TYPE_MS = 100;
const DELETE_MS = 75;
const HOLD_MS = 2200;
const GAP_MS = 180;

export default function RoleRotator({
  roles,
  article = false,
  className,
}: {
  roles: string[];
  article?: boolean;
  className?: string;
}) {
  const items = article
    ? roles.map((r) => `${/^[aeiou]/i.test(r) ? "an" : "a"} ${r}`)
    : roles;

  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  // Detect reduced-motion preference on the client.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const key = items.join("|");

  // One timeout per state change: each render schedules exactly the next step,
  // and cleanup cancels it — StrictMode-safe, timing matches the constants.
  useEffect(() => {
    if (reduced || items.length === 0) {
      setText(items[0] ?? "");
      return;
    }

    const full = items[index % items.length];
    let delay: number;
    let step: () => void;

    if (!deleting) {
      if (text === full) {
        delay = HOLD_MS;
        step = () => setDeleting(true);
      } else {
        delay = TYPE_MS;
        step = () => setText(full.slice(0, text.length + 1));
      }
    } else {
      if (text.length === 0) {
        delay = GAP_MS;
        step = () => {
          setDeleting(false);
          setIndex((i) => (i + 1) % items.length);
        };
      } else {
        delay = DELETE_MS;
        step = () => setText(text.slice(0, -1));
      }
    }

    const t = setTimeout(step, delay);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, deleting, index, reduced, key]);

  return (
    <span className={className} aria-live="polite">
      <span className="sr-only">{items[index % items.length]}</span>
      <span className="role-gradient" aria-hidden="true">
        {text}
      </span>
      {!reduced && <span className="caret" aria-hidden="true" />}
    </span>
  );
}
