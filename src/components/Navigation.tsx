"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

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
        scrolled ? "bg-black/90 backdrop-blur-lg py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold tracking-tighter uppercase flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full"></div>
          Ayan
        </Link>
        <div className="hidden md:flex items-center gap-10 text-xs font-bold tracking-[0.2em] uppercase">
          <Link href="#work" className="hover:text-accent transition-colors">
            Work
          </Link>
          <a
            href="https://www.instagram.com/insigniaedits/"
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
      </div>
    </motion.nav>
  );
}
