"use client";

import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/data";
import ThemeSwitcher from "@/components/ui/ThemeSwitcher";

function fireCVBlast(e: React.MouseEvent<HTMLAnchorElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent("particle-blast", {
    detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size: "medium" },
  }));
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close menu on route change / scroll
  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-bg/95 backdrop-blur-sm border-b border-border"
          : ""
      }`}
    >
      <nav className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <span className="font-mono text-sm text-accent font-bold">VS</span>

        {/* Desktop nav links */}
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

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-3">
          <ThemeSwitcher />
          <a
            href="/cv.pdf"
            target="_blank"
            onClick={fireCVBlast}
            className="text-sm px-4 py-2 border border-accent text-accent rounded hover:bg-accent hover:text-white transition-all duration-200"
          >
            CV
          </a>
        </div>

        {/* Mobile right: ThemeSwitcher + hamburger */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeSwitcher />
          <button
            onClick={() => setMenuOpen((p) => !p)}
            className="p-2 text-muted hover:text-white transition-colors"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 6H17M3 10H17M3 14H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-bg/98 backdrop-blur-sm">
          <ul className="px-5 py-2">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="flex items-center py-4 text-base text-muted hover:text-white transition-colors border-b border-border/40 last:border-0"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 py-4 border-t border-border">
            <a
              href="/cv.pdf"
              target="_blank"
              onClick={(e) => { closeMenu(); fireCVBlast(e); }}
              className="flex items-center justify-center w-full py-3 border border-accent text-accent rounded font-medium hover:bg-accent hover:text-white transition-all duration-200"
            >
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
