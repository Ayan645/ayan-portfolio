"use client";

import { motion } from "framer-motion";
import { SectionHeader } from "@/components/SectionHeader";
import { engineeringProjects } from "@/data/engineeringProjects";

export function EngineeringSection() {
  return (
    <section
      id="engineering"
      className="py-24 px-6 max-w-[1400px] mx-auto border-t border-white/10"
    >
      <SectionHeader
        number="01"
        title="Engineering"
        subtitle="Systems, Applied AI & Full-Stack Software — SPPU Computer Engineering '27"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {engineeringProjects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between p-8 bg-[#050505] border border-white/10 hover:border-accent/60 transition-colors"
          >
            <div>
              <p className="text-xs font-bold tracking-[0.2em] uppercase text-accent mb-3">
                {project.category}
              </p>
              <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-4">
                {project.title}
              </h3>
              <p className="text-sm text-white/80 leading-relaxed mb-4">
                {project.summary}
              </p>
              <p className="text-xs uppercase tracking-[0.15em] text-secondary mb-6">
                {project.highlight}
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-5">
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider border border-white/15 text-white/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 w-fit text-xs font-bold uppercase tracking-[0.2em] text-accent hover:text-white transition-colors"
              >
                View Source on GitHub ↗
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
