"use client";

import { motion } from "framer-motion";
import { GITHUB_URL } from "@/lib/contact";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-20">
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 w-full max-w-[1400px] px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start"
        >
          <p className="text-xs font-bold tracking-[0.25em] uppercase text-secondary mb-4">
            Ayan Sheikh · Pune, India · SPPU &apos;27
          </p>
          <h1 className="text-[11vw] sm:text-[9vw] md:text-[7.5vw] font-black tracking-tighter leading-[0.88] uppercase m-0 p-0">
            <span className="block text-white">Software &amp;</span>
            <span className="block text-accent">Creative Editor</span>
          </h1>
          <div className="mt-12 md:mt-16 flex flex-col sm:flex-row flex-wrap items-start sm:items-center gap-6">
            <p className="text-secondary max-w-md text-sm uppercase tracking-widest font-medium leading-relaxed">
              Building local-first AI &amp; video systems in Python, TypeScript &amp; FFmpeg alongside commercial edits.
            </p>
            <a
              href="#engineering"
              className="group flex items-center gap-4 bg-accent text-black px-8 py-4 uppercase text-xs font-bold tracking-[0.2em] hover:bg-white transition-colors shadow-[0_0_40px_rgba(204,255,0,0.4)]"
            >
              Engineering Work
            </a>
            <a
              href="#work"
              className="group flex items-center gap-4 border border-white/20 text-white px-8 py-4 uppercase text-xs font-bold tracking-[0.2em] hover:border-white transition-colors"
            >
              Film &amp; Reels
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 border border-white/20 text-secondary px-6 py-4 uppercase text-xs font-bold tracking-[0.2em] hover:border-accent hover:text-accent transition-colors"
            >
              GitHub ↗
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
