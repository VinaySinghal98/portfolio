"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionLabel number="04" label="Experience" />

      <div className="space-y-12">
        {EXPERIENCE.map((exp, i) => (
          <motion.div
            key={exp.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="grid md:grid-cols-[200px_1fr] gap-8 pb-12 border-b border-border last:border-0"
          >
            <div>
              <span className="font-mono text-xs text-accent">{exp.id}</span>
              <p className="text-sm text-muted mt-2">{exp.period}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-1">{exp.role}</h3>
              <p className="text-accent text-sm mb-4">{exp.company}</p>
              <p className="text-muted leading-relaxed mb-6">{exp.description}</p>
              <ul className="space-y-2">
                {exp.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-muted">
                    <span className="text-accent mt-0.5">→</span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
