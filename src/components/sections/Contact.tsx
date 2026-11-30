"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 max-w-6xl mx-auto">
      <SectionLabel number="06" label="Let&apos;s Talk" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Open to new <span className="text-accent">opportunities</span>.
        </h2>
        <p className="text-muted leading-relaxed mb-10">
          If you&apos;re hiring for a Senior Frontend Engineer role or want to talk about
          a project, I&apos;d love to hear from you.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="mailto:singhalvinay84@gmail.com"
            className="px-6 py-3 bg-accent text-white rounded font-medium hover:bg-accent-hover transition-colors duration-200"
          >
            Email me
          </a>
          <a
            href="https://linkedin.com/in/vinay-singhals"
            target="_blank"
            className="px-6 py-3 border border-border text-white rounded font-medium hover:border-accent transition-colors duration-200"
          >
            LinkedIn ↗
          </a>
          <a
            href="https://github.com/VinaySinghal98"
            target="_blank"
            className="px-6 py-3 border border-border text-white rounded font-medium hover:border-accent transition-colors duration-200"
          >
            GitHub ↗
          </a>
        </div>
      </motion.div>
    </section>
  );
}
