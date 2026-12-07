"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";
import Tag from "@/components/ui/Tag";
import { PROJECTS, ENTERPRISE_PROJECTS } from "@/lib/data";

export default function Projects() {
  return (
    <section id="work" className="py-20 px-5 max-w-6xl mx-auto">
      <SectionLabel number="05" label="Selected Work" />

      {/* Personal projects with links */}
      <div className="grid sm:grid-cols-2 gap-5 mb-5">
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group p-5 rounded-xl border border-border bg-surface hover:border-accent transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <span className="font-mono text-xs text-accent">{project.id}</span>
              <span className="text-xs px-2 py-1 rounded-full bg-green-400/10 text-green-400 font-mono flex-shrink-0">
                {project.status}
              </span>
            </div>
            <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-accent transition-colors duration-200">
              {project.title}
            </h3>
            <p className="text-muted text-sm leading-relaxed mb-5">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {project.tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            <div className="flex gap-4">
              <a href={project.liveUrl} target="_blank" className="text-sm text-accent hover:underline">
                Live ↗
              </a>
              <a href={project.githubUrl} target="_blank" className="text-sm text-muted hover:text-white transition-colors duration-200">
                GitHub ↗
              </a>
            </div>
          </motion.div>
        ))}

        {/* Placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="p-5 rounded-xl border border-dashed border-border flex flex-col items-center justify-center text-center min-h-40"
        >
          <p className="text-muted text-sm mb-2">More projects coming soon</p>
          <a href="https://github.com/VinaySinghal98" target="_blank" className="text-xs font-mono text-accent hover:underline">
            github.com/VinaySinghal98 ↗
          </a>
        </motion.div>
      </div>

      {/* Enterprise projects — text only */}
      <div className="mt-10">
        <p className="text-xs font-mono text-muted uppercase tracking-widest mb-5">
          Professional Work at Zenarate
        </p>
        <div className="grid sm:grid-cols-2 gap-4">
          {ENTERPRISE_PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-5 rounded-xl border border-border bg-surface/50"
            >
              <h3 className="text-base font-semibold text-white mb-3">{project.title}</h3>
              <p className="text-muted text-sm leading-relaxed mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Tag key={tag}>{tag}</Tag>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
