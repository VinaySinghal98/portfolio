"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/data";

function fireBlast(e: React.MouseEvent<HTMLAnchorElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  window.dispatchEvent(new CustomEvent("particle-blast", { detail: { x, y } }));
}

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center px-5 max-w-6xl mx-auto pt-24 pb-12">
      {/* Status pill */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-2 mb-8"
      >
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
        <span className="text-sm text-muted font-mono">
          Senior Frontend Engineer · Gurugram, India
        </span>
      </motion.div>

      {/* Main heading */}
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none mb-6"
      >
        I build
        <br />
        <span className="text-accent">fast, interactive</span>
        <br />
        web apps.
      </motion.h1>

      {/* Subtext */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="text-base md:text-lg text-muted max-w-xl mb-10 leading-relaxed"
      >
        4+ years at Zenarate building real-time AI training simulations with React,
        TypeScript, and WebSockets. Now looking for my next challenge.
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap gap-3 mb-16"
      >
        <a
          href="#work"
          onClick={fireBlast}
          className="px-5 py-3 bg-accent text-white rounded font-medium hover:bg-accent-hover transition-colors duration-200 text-sm md:text-base"
        >
          View my work
        </a>
        <a
          href="#contact"
          onClick={fireBlast}
          className="px-5 py-3 border border-border text-white rounded font-medium hover:border-accent transition-colors duration-200 text-sm md:text-base"
        >
          Contact me
        </a>
        <a
          href="/cv.pdf"
          target="_blank"
          onClick={fireBlast}
          className="px-5 py-3 text-muted font-medium hover:text-white transition-colors duration-200 text-sm md:text-base"
        >
          CV ↗
        </a>
      </motion.div>

      {/* Stats row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8 border-t border-border"
      >
        {STATS.map((stat) => (
          <div key={stat.label}>
            <p className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.value}</p>
            <p className="text-xs md:text-sm text-muted">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
