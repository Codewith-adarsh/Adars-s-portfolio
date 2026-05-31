'use client';

import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Brain, Briefcase, Code2, Sparkles } from 'lucide-react';

const infoCards = [
  {
    icon: MapPin,
    label: 'Location',
    value: 'Lucknow, India',
    color: 'text-primary-light',
  },
  {
    icon: GraduationCap,
    label: 'Education',
    value: 'B.Tech CSE, BBDITM (AKTU)',
    detail: 'CGPA 7.6',
    color: 'text-accent',
  },
  {
    icon: Brain,
    label: 'Focus',
    value: 'AI Engineering & Full Stack',
    color: 'text-primary-light',
  },
  {
    icon: Briefcase,
    label: 'Status',
    value: 'Open to Opportunities',
    color: 'text-success',
  },
];

const expertiseTags = [
  'Generative AI',
  'LLM Applications',
  'Agentic AI',
  'RAG',
  'Full Stack Development',
  'FastAPI',
  'React',
  'Next.js',
  'MongoDB',
  'MySQL',
  'Computer Vision',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.35, ease: 'easeOut' as const },
  },
};

export default function About() {
  return (
    <section id="about" className="section-padding relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-[420px] w-[420px] rounded-full bg-primary/[0.04] blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 h-[320px] w-[320px] rounded-full bg-accent/[0.03] blur-[100px]" />
      </div>

      <div className="container-custom relative z-10 mx-auto">
        {/* ── Section Heading ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-4 py-1.5 text-sm text-primary-light">
            <Sparkles className="h-4 w-4" />
            Get to know me
          </div>
          <h2 className="section-heading gradient-text">About Me</h2>
        </motion.div>

        {/* ── Two-column layout ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 lg:grid-cols-2"
        >
          {/* Left — Professional Story Card */}
          <motion.div variants={itemVariants} className="glass-card p-8 lg:p-10">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary-light">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-text-primary">
                My Journey
              </h3>
            </div>

            <div className="space-y-4 text-[0.9375rem] leading-relaxed text-text-secondary">
              <p>
                I&apos;m an{' '}
                <span className="font-medium text-primary-light">
                  AI/ML Engineer
                </span>{' '}
                and{' '}
                <span className="font-medium text-accent-light">
                  Full Stack Developer
                </span>{' '}
                passionate about building intelligent, production-grade software
                that solves real-world problems.
              </p>

              <p>
                With hands-on experience building{' '}
                <span className="text-text-primary">
                  LLM-powered applications
                </span>
                ,{' '}
                <span className="text-text-primary">
                  AI automation systems
                </span>
                ,{' '}
                <span className="text-text-primary">
                  computer vision solutions
                </span>
                , and{' '}
                <span className="text-text-primary">
                  scalable web applications
                </span>
                , I bridge the gap between cutting-edge AI research and
                practical engineering — turning complex models into reliable,
                user-facing products.
              </p>

              <p>
                I thrive at the intersection of AI and software engineering,
                where I can leverage modern frameworks and cloud infrastructure
                to ship fast, iterate quickly, and deliver genuine impact.
              </p>
            </div>
          </motion.div>

          {/* Right — Info Cards Grid */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {infoCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.label}
                  variants={itemVariants}
                  className="glass-card flex items-start gap-4 p-6"
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 ${card.color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="mb-0.5 text-xs font-medium uppercase tracking-wider text-text-muted">
                      {card.label}
                    </p>
                    <p className="text-[0.9375rem] font-medium text-text-primary">
                      {card.value}
                    </p>
                    {card.detail && (
                      <p className="mt-0.5 text-sm text-text-secondary">
                        {card.detail}
                      </p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>

        {/* ── Expertise Tags ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14"
        >
          <motion.p
            variants={itemVariants}
            className="mb-5 text-center text-sm font-medium uppercase tracking-wider text-text-muted"
          >
            Core Expertise
          </motion.p>

          <motion.div
            variants={containerVariants}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {expertiseTags.map((tag) => (
              <motion.span
                key={tag}
                variants={tagVariants}
                className="skill-tag"
              >
                {tag}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
