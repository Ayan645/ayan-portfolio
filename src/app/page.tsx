"use client";

import { useState } from "react";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { EngineeringSection } from "@/components/EngineeringSection";
import { SectionHeader } from "@/components/SectionHeader";
import { VideoThumbnail } from "@/components/VideoThumbnail";
import { ContactForm } from "@/components/ContactForm";
import { projects } from "@/data/projects";
import {
  CONTACT_EMAIL,
  GITHUB_URL,
  INSTAGRAM_URL,
  LINKEDIN_URL,
} from "@/lib/contact";
import { motion, AnimatePresence } from "framer-motion";

type Tab = "barstock" | "barbank" | "sehej" | "old-film" | "more-film";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("barstock");

  const tabs: { id: Tab; label: string; type: "grid" | "folder"; folderId?: string }[] = [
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
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-accent focus:text-black focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-[0.2em]"
      >
        Skip to main content
      </a>

      <Navigation />

      <div id="main-content" tabIndex={-1}>
        <Hero />

        <EngineeringSection />

        {/* TABBED VIDEO WORK SECTION */}
        <section
          id="work"
          className="min-h-[80vh] py-24 px-6 max-w-[1400px] mx-auto border-t border-white/10"
        >
          <SectionHeader
            number="02"
            title="Film & Reels"
            subtitle="Commercial Brand Campaigns, Short-Form Reels & Narrative Edits"
          />

          {/* Minimal Tab Navigation */}
          <div
            role="tablist"
            aria-label="Video portfolio categories"
            className="flex flex-wrap justify-center gap-6 md:gap-12 mb-16 border-b border-white/10 pb-8 w-full max-w-4xl mx-auto"
          >
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative text-xs md:text-sm font-bold tracking-[0.2em] uppercase transition-colors px-2 py-1 cursor-pointer ${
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
                      loading="lazy"
                    ></iframe>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="py-32 px-6 border-t border-white/10 bg-[#020202]">
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-8">
                Let&apos;s <br />
                <span className="text-accent">Build</span>
              </h2>
              <div className="flex flex-col gap-6">
                <p className="text-secondary text-sm font-bold tracking-[0.2em] uppercase mb-2">
                  Direct Channels
                </p>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight text-accent hover:text-white transition-colors inline-flex items-center gap-4 w-fit"
                >
                  @insigniaedits ↗
                </a>
                <div className="h-px w-24 bg-white/10 my-2"></div>
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="text-lg md:text-xl font-bold tracking-tight hover:text-accent transition-colors inline-block w-fit text-secondary"
                >
                  {CONTACT_EMAIL}
                </a>
                <div className="flex flex-wrap gap-6 pt-2 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    LinkedIn ↗
                  </a>
                </div>
              </div>
            </div>
            <div>
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
