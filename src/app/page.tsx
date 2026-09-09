"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { VideoThumbnail } from "@/components/VideoThumbnail";
import { ContactForm } from "@/components/ContactForm";
import { projects } from "@/data/projects";
import { motion, AnimatePresence } from "framer-motion";

type Tab = "barstock" | "barbank" | "sehej" | "old-film" | "more-film";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("barstock");

  const tabs: { id: Tab; label: string; type: "grid" | "folder", folderId?: string }[] = [
    { id: "barstock", label: "Barstock Exchange", type: "grid" },
    { id: "barbank", label: "Barbank", type: "grid" },
    { id: "sehej", label: "Sehej Edits", type: "folder", folderId: "1mnL7W5U29olZTB9040cuKBCCcdBGPpKw" },
    { id: "old-film", label: "Old Film", type: "folder", folderId: "19wybPo13PUuEUQRwp127qa7f0WkNQ-Wu" },
    { id: "more-film", label: "More Film", type: "folder", folderId: "1lHdBdgtxybZ91zAasl_zjibmkcE3bavH" },
  ];

  const activeProjects = projects.filter((p) => p.section === activeTab);
  const activeTabData = tabs.find((t) => t.id === activeTab)!;

  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      
      <Hero />

      {/* TABBED WORK SECTION */}
      <div id="work" className="min-h-[80vh] py-20 px-6 max-w-[1400px] mx-auto flex flex-col items-center">
        
        {/* Minimal Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16 border-b border-white/10 pb-8 w-full max-w-4xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative text-xs md:text-sm font-bold tracking-[0.2em] uppercase transition-colors px-2 py-1 ${
                activeTab === tab.id ? "text-accent" : "text-secondary hover:text-white"
              }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute -bottom-[33px] left-0 right-0 h-[2px] bg-accent"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content with Framer Motion */}
        <div className="w-full relative min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              {activeTabData.type === "grid" ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                  {activeProjects.map((project) => (
                    <VideoThumbnail key={project.id} project={project} />
                  ))}
                </div>
              ) : (
                <div className="w-full aspect-[4/3] md:aspect-video bg-[#050505] overflow-hidden border border-white/5 rounded-lg shadow-2xl">
                  <iframe 
                    src={`https://drive.google.com/embeddedfolderview?id=${activeTabData.folderId}#grid`} 
                    className="w-full h-full border-none"
                    title={activeTabData.label}
                  ></iframe>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* CONTACT */}
      <div id="contact" className="py-32 px-6 border-t border-white/10 bg-[#020202]">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8">
              Let&apos;s <br/><span className="text-accent">Create</span>
            </h2>
            <div className="flex flex-col gap-6">
              <p className="text-secondary text-sm font-bold tracking-[0.2em] uppercase mb-4">Direct Message</p>
              <a
                href="https://www.instagram.com/insigniaedits/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-4xl md:text-5xl font-black uppercase tracking-tight text-accent hover:text-white transition-colors inline-block w-fit flex items-center gap-4"
              >
                @insigniaedits ↗
              </a>
              <div className="h-px w-24 bg-white/10 my-4"></div>
              <a href="mailto:contact@ayansheikh.com" className="text-xl font-bold uppercase tracking-tight hover:text-accent transition-colors inline-block w-fit text-secondary">
                hello@ayansheikh.com
              </a>
            </div>
          </div>
          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </main>
  );
}
