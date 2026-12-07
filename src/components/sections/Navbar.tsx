"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/data";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-bg/90 backdrop-blur-sm border-b border-border" : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <span className="font-mono text-sm text-accent font-bold">VS</span>
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-muted hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden md:flex items-center gap-3">
          <ThemeSwitcher />
          <a
            href="/cv.pdf"
            target="_blank"
            className="text-sm px-4 py-2 border border-accent text-accent rounded hover:bg-accent hover:text-white transition-all duration-200"
          >
            CV
          </a>
        </div>
      </nav>
    </header>
  );
}
