"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  number?: string;
}

export function SectionHeader({ title, subtitle, number }: SectionHeaderProps) {
  return (
    <div className="mb-12 md:mb-20">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-2"
      >
        <div className="flex items-start gap-4 md:gap-6">
          {number && (
            <span className="text-accent text-lg md:text-2xl font-bold tracking-tighter mt-1 md:mt-2">
              {number}
            </span>
          )}
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase">
            {title}
          </h2>
        </div>
        {subtitle && (
          <p className="text-secondary tracking-[0.2em] uppercase text-xs md:text-sm mt-4 font-bold max-w-xl md:ml-[3.5rem]">
            {subtitle}
          </p>
        )}
      </motion.div>
    </div>
  );
}
