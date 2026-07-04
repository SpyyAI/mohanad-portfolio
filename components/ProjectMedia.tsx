"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, X, Maximize2, Images, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProjectMediaItem } from "@/data/content";

export default function ProjectMedia({
  media,
  title,
}: {
  media: ProjectMediaItem | ProjectMediaItem[];
  title: string;
}) {
  const items = Array.isArray(media) ? media : [media];
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const cover = items[0];
  const coverIsVideo = cover.type === "video";
  const active = items[idx % items.length];
  const activeIsVideo = active.type === "video";
  const activeCaption = active.alt ?? `${title} preview`;
  const many = items.length > 1;

  // Play muted on hover, pause + reset on leave (cover video only).
  const handleEnter = () => {
    if (coverIsVideo && videoRef.current) videoRef.current.play().catch(() => {});
  };
  const handleLeave = () => {
    if (coverIsVideo && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const openLightbox = () => {
    setIdx(0);
    setOpen(true);
  };
  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length);
  const next = () => setIdx((i) => (i + 1) % items.length);

  // Esc closes, arrows navigate; lock body scroll while the lightbox is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (many && e.key === "ArrowLeft") prev();
      if (many && e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, many, items.length]);

  return (
    <>
      <button
        type="button"
        onClick={openLightbox}
        onMouseEnter={handleEnter}
        onMouseLeave={handleLeave}
        aria-label={`Open ${title} media`}
        className="group/media relative -mx-6 -mt-6 mb-5 block aspect-video w-[calc(100%+3rem)] overflow-hidden rounded-t-[1rem] border-b border-border bg-bg"
      >
        {coverIsVideo ? (
          <video
            ref={videoRef}
            src={cover.src}
            poster={cover.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-full w-full object-cover"
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={cover.src}
            alt={cover.alt ?? `${title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover/media:scale-[1.04]"
          />
        )}

        {/* Overlay affordances */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent opacity-70" />
        {many && (
          <span className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full border border-white/20 bg-black/50 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <Images size={13} /> {items.length}
          </span>
        )}
        <span className="pointer-events-none absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-transform group-hover/media:scale-110">
          {coverIsVideo ? <Play size={16} className="ml-0.5" /> : <Maximize2 size={15} />}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
            >
              <X size={20} />
            </button>

            {many && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous"
                  className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next"
                  className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}

            <motion.div
              className="relative w-full max-w-5xl"
              initial={{ scale: 0.96, y: 8 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              {activeIsVideo ? (
                <video
                  key={active.src}
                  src={active.src}
                  poster={active.poster}
                  controls
                  autoPlay
                  playsInline
                  className="max-h-[85vh] w-full rounded-xl border border-white/10 bg-black"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={active.src}
                  src={active.src}
                  alt={activeCaption}
                  className="max-h-[85vh] w-full rounded-xl border border-white/10 object-contain"
                />
              )}
              <p className="mt-3 text-center text-sm text-white/70">
                {activeCaption}
                {many && (
                  <span className="ml-2 text-white/40">
                    {(idx % items.length) + 1} / {items.length}
                  </span>
                )}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
