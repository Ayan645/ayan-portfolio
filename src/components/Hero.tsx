"use client";

import { motion } from "framer-motion";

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
          <h1 className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-black tracking-tighter leading-[0.85] uppercase m-0 p-0 text-white">
            Creative
          </h1>
          <h1 className="text-[12vw] sm:text-[10vw] md:text-[8vw] font-black tracking-tighter leading-[0.85] uppercase m-0 p-0 text-accent">
            Editor
          </h1>
          <div className="mt-12 md:mt-16 flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <p className="text-secondary max-w-sm text-sm uppercase tracking-widest font-medium leading-relaxed">
              Crafting cinematic narratives & high-impact short-form content.
            </p>
            <a
              href="https://www.instagram.com/insigniaedits/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 bg-accent text-black px-8 py-4 uppercase text-xs font-bold tracking-[0.2em] hover:bg-white transition-colors shadow-[0_0_40px_rgba(204,255,0,0.4)]"
            >
              Follow @insigniaedits
              <motion.span 
                className="inline-block"
                initial={{ x: 0 }}
                whileHover={{ x: 5 }}
              >
                ↗
              </motion.span>
            </a>
            <a
              href="#work"
              className="group flex items-center gap-4 border border-white/20 text-white px-8 py-4 uppercase text-xs font-bold tracking-[0.2em] hover:border-white transition-colors"
            >
              Explore Work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
