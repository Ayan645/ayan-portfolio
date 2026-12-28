"use client";

import { motion } from "framer-motion";
import type { Project } from "@/data/projects";

interface VideoThumbnailProps {
  project: Project;
}

export function VideoThumbnail({ project }: VideoThumbnailProps) {
  const isInstagram = project.video.includes("instagram.com");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="w-full flex justify-center"
    >
      {isInstagram ? (
        <div className="w-full max-w-[320px] aspect-[9/16] bg-[#050505] overflow-hidden border border-white/5 rounded-md shadow-lg shadow-black/50">
          <iframe
            src={`${project.video.replace(/\/$/, '')}/embed`}
            title={`${project.client} — ${project.title}`}
            loading="lazy"
            className="w-full h-full border-none"
            allow="encrypted-media"
          ></iframe>
        </div>
      ) : (
        <div className="w-full aspect-video bg-[#050505] overflow-hidden border border-white/5 flex items-center justify-center p-6 text-center">
           <div>
             <h4 className="text-xl font-bold uppercase text-white mb-2">{project.title}</h4>
             <a 
                href={project.video} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs tracking-widest text-accent uppercase hover:underline"
              >
                Open Project ↗
              </a>
           </div>
        </div>
      )}
    </motion.div>
  );
}
