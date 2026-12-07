"use client";

import { motion } from "framer-motion";
import SectionLabel from "@/components/ui/SectionLabel";

export default function About() {
  return (
    <section id="about" className="py-20 px-5 max-w-6xl mx-auto">
      <SectionLabel number="02" label="Who I Am" />

      <div className="grid md:grid-cols-2 gap-10 md:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
            Frontend engineer who cares about{" "}
            <span className="text-accent">performance</span> and{" "}
            <span className="text-accent">developer experience</span>.
          </h2>
          <p className="text-muted leading-relaxed mb-4 text-sm md:text-base">
            I&apos;ve spent 4 years at Zenarate building AI-powered training simulations — real-time
            voice interfaces, WebSocket-driven conversations, and large-scale React applications
            used by enterprise clients.
          </p>
          <p className="text-muted leading-relaxed text-sm md:text-base">
            I&apos;m now looking to bring that experience to a product company or GCC where I can
            work on hard problems at scale. I write clean TypeScript, obsess over performance,
            and move fast without breaking things.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-4"
        >
          <div className="p-5 rounded-lg border border-border bg-surface">
            <p className="text-xs font-mono text-muted mb-1">Currently</p>
            <p className="text-white font-medium text-sm md:text-base">Senior Frontend Engineer at Zenarate</p>
          </div>
          <div className="p-5 rounded-lg border border-border bg-surface">
            <p className="text-xs font-mono text-muted mb-1">Location</p>
            <p className="text-white font-medium text-sm md:text-base">Gurugram, India</p>
          </div>
          <div className="p-5 rounded-lg border border-border bg-surface">
            <p className="text-xs font-mono text-muted mb-1">Open to</p>
            <p className="text-white font-medium text-sm md:text-base">Senior Frontend / Full-Stack roles at product companies &amp; GCCs</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
