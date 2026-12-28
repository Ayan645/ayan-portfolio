"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { GITHUB_URL, INSTAGRAM_URL } from "@/lib/contact";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen ? "bg-black/90 backdrop-blur-lg py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter uppercase flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          Ayan
        </Link>

        <div className="hidden md:flex items-center gap-8 text-xs font-bold tracking-[0.2em] uppercase">
          <Link href="#engineering" className="hover:text-accent transition-colors">
            Engineering
          </Link>
          <Link href="#work" className="hover:text-accent transition-colors">
            Edits
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-white transition-colors flex items-center gap-1 border border-accent/30 hover:border-white px-4 py-2 rounded-full"
          >
            @insigniaedits
          </a>
          <Link href="#contact" className="hover:text-accent transition-colors">
            Contact
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
          className="md:hidden text-xs font-bold tracking-[0.2em] uppercase border border-white/20 px-4 py-2 text-white hover:border-accent hover:text-accent transition-colors"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-white/10 mt-4 px-6 py-4 flex flex-col gap-4 text-xs font-bold tracking-[0.2em] uppercase bg-black/95">
          <Link
            href="#engineering"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-accent transition-colors"
          >
            Engineering
          </Link>
          <Link
            href="#work"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-accent transition-colors"
          >
            Edits
          </Link>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-accent transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
            className="py-1 text-accent hover:text-white transition-colors"
          >
            @insigniaedits ↗
          </a>
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="py-1 hover:text-accent transition-colors"
          >
            Contact
          </Link>
        </div>
      )}
    </motion.nav>
  );
}
