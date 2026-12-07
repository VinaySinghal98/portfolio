"use client";

import { motion } from "framer-motion";
import { STATS } from "@/lib/data";
import { useTheme } from "@/context/ThemeContext";

type BlastSize = "large" | "medium" | "small";

function fireBlast(e: React.MouseEvent<HTMLAnchorElement>, size: BlastSize) {
  const rect = e.currentTarget.getBoundingClientRect();
  window.dispatchEvent(new CustomEvent("particle-blast", {
    detail: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2, size },
  }));
}

export default function Hero() {
  const { theme } = useTheme();
  const isDoom = theme.id === "doomsday";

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
        <span
          className="text-sm font-mono tracking-widest uppercase"
          style={{ color: isDoom ? "#4ade80" : "var(--accent-color)" }}
        >
          {isDoom ? "Doom Energy Active" : "Senior Frontend Engineer · Gurugram, India"}
        </span>
      </motion.div>

      {/* Main heading */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="mb-2"
      >
        {isDoom ? (
          <>
            <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tight leading-none text-white uppercase">
              VINAY
            </h1>
            <h1 className="text-6xl sm:text-7xl md:text-9xl font-black tracking-tight leading-none uppercase text-accent">
              SINGHAL
            </h1>
            <div className="mt-3 h-0.5 w-24 bg-red-500" />
          </>
        ) : (
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight leading-none">
            I build
            <br />
            <span className="text-accent">fast, interactive</span>
            <br />
            web apps.
          </h1>
        )}
      </motion.div>

      {/* Subtitle / role */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-6 mb-10"
      >
        {isDoom ? (
          <p className="text-sm font-mono tracking-[0.3em] uppercase text-muted mb-3">
            Senior Frontend Engineer
          </p>
        ) : null}
        <p className="text-base md:text-lg text-muted max-w-xl leading-relaxed">
          4+ years at Zenarate building real-time AI training simulations with React,
          TypeScript, and WebSockets.{isDoom ? " Click any button to release the energy." : " Now looking for my next challenge."}
        </p>
      </motion.div>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex flex-wrap gap-4 mb-16"
      >
        {isDoom ? (
          <>
            {/* Doom style: green outlined */}
            <a
              href="#work"
              onClick={(e) => fireBlast(e, "large")}
              className="flex items-center gap-2 px-6 py-3 font-mono text-sm tracking-widest uppercase transition-all duration-200"
              style={{
                border: "1px solid #4ade80",
                color: "#4ade80",
                background: "transparent",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(74,222,128,0.12)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <span>⚡</span> View My Work
            </a>
            {/* Doom style: red outlined */}
            <a
              href="/cv.pdf"
              target="_blank"
              onClick={(e) => fireBlast(e, "medium")}
              className="flex items-center gap-2 px-6 py-3 font-mono text-sm tracking-widest uppercase transition-all duration-200"
              style={{
                border: "1px solid #ef4444",
                color: "#ef4444",
                background: "transparent",
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = "rgba(239,68,68,0.12)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = "transparent"; }}
            >
              <span>↗</span> Download CV
            </a>
          </>
        ) : (
          <>
            <a
              href="#work"
              onClick={(e) => fireBlast(e, "large")}
              className="px-5 py-3 bg-accent text-white rounded font-medium hover:bg-accent-hover transition-colors duration-200 text-sm md:text-base"
            >
              View my work
            </a>
            <a
              href="#contact"
              className="px-5 py-3 border border-border text-white rounded font-medium hover:border-accent transition-colors duration-200 text-sm md:text-base"
            >
              Contact me
            </a>
            <a
              href="/cv.pdf"
              target="_blank"
              onClick={(e) => fireBlast(e, "medium")}
              className="px-5 py-3 text-muted font-medium hover:text-white transition-colors duration-200 text-sm md:text-base"
            >
              CV ↗
            </a>
          </>
        )}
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
