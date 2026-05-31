'use client';

import { motion } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';

const highlights = [
  'Built multiple AI-powered production-grade applications',
  'Developed end-to-end full stack systems',
  'Integrated LLM APIs into real-world products',
  'Implemented authentication and database architectures',
  'Deployed applications using modern DevOps practices',
  'Designed AI workflows and automation systems',
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.45,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute right-1/4 top-1/4 h-[450px] w-[600px] rounded-full bg-accent/[0.04] blur-[120px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* ── Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-16 text-center"
        >
          <h2 className="section-heading gradient-text mb-4">Experience</h2>
          <p className="section-subheading mx-auto">
            My journey building real-world software and AI systems
          </p>
        </motion.div>

        {/* ── Timeline ── */}
        <div className="relative mx-auto max-w-3xl">
          {/* Vertical timeline line */}
          <div className="timeline-line" />

          {/* Timeline node / dot */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="absolute left-[1.5rem] top-8 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center"
          >
            <span className="block h-3.5 w-3.5 rounded-full border-2 border-primary bg-primary/30 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
          </motion.div>

          {/* Experience card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.1, 0.25, 1] }}
            className="ml-14 sm:ml-16"
          >
            <div className="glass-card p-6 sm:p-8">
              {/* Role header */}
              <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Briefcase size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text-primary leading-snug">
                      AI/ML Engineer & Full Stack Developer
                    </h3>
                    <p className="mt-0.5 text-sm text-primary-light font-medium">
                      Independent Projects
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-sm text-text-muted shrink-0">
                  <Calendar size={14} strokeWidth={1.8} />
                  <span>Oct 2024 – Present</span>
                </div>
              </div>

              {/* Highlights */}
              <motion.ul
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="space-y-3"
              >
                {highlights.map((item) => (
                  <motion.li
                    key={item}
                    variants={itemVariants}
                    className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-text-secondary"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0 text-success"
                    />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          </motion.div>
        </div>

        {/* ── Bottom note ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="mx-auto mt-12 max-w-2xl"
        >
          <div className="flex items-start gap-3 rounded-xl border border-primary/10 bg-primary/[0.04] px-5 py-4">
            <ArrowRight
              size={18}
              strokeWidth={1.8}
              className="mt-0.5 shrink-0 text-primary"
            />
            <p className="text-sm leading-relaxed text-text-secondary">
              While this experience is independent, each project was built
              to production standards — complete with authentication,
              databases, CI/CD, and real users. The work speaks for itself
              and demonstrates genuine engineering capability.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
