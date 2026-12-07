"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-5 max-w-6xl mx-auto">
      <SectionLabel number="04" label="Experience" />

      <div className="space-y-10">
        {EXPERIENCE.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="pb-10 border-b border-border last:border-0"
          >
            {/* Meta row */}
            <div className="flex items-center gap-4 mb-3">
              <span className="font-mono text-xs text-accent">{exp.id}</span>
              <span className="text-xs text-muted">{exp.period}</span>
            </div>

            <h3 className="text-lg md:text-xl font-bold text-white mb-1">{exp.role}</h3>
            <p className="text-accent text-sm mb-4">{exp.company}</p>
            <p className="text-muted leading-relaxed mb-5 text-sm md:text-base">{exp.description}</p>
            <ul className="space-y-2">
              {exp.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 text-sm text-muted">
                  <span className="text-accent mt-0.5 flex-shrink-0">→</span>
                  {h}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
