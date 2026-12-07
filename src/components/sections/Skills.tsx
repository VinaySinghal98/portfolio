"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import { SKILL_GROUPS } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-5 max-w-6xl mx-auto">
      <SectionLabel number="03" label="Skills" />

      <div className="space-y-8">
        {SKILL_GROUPS.map((group, i) => (
          <motion.div
            key={group.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
          >
            <p className="text-xs font-mono text-muted uppercase tracking-widest mb-3">
              {group.label}
            </p>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs md:text-sm border border-border rounded-md bg-surface text-gray-300 hover:border-accent hover:text-white transition-all duration-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
