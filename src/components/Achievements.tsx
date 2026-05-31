'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Brain,
  Rocket,
  Sparkles,
  Eye,
  Zap,
  UserCheck,
  CheckCircle2,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

/* ── Animated counter hook ── */
function useCounter(target: number, duration = 1.6) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const startTime = performance.now();

    function tick(now: number) {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);

      if (current !== start) {
        start = current;
        setCount(current);
      }

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setCount(target);
      }
    }

    requestAnimationFrame(tick);
  }, [inView, target, duration]);

  return { count, ref };
}

/* ── Stat data ── */
interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: LucideIcon;
}

const stats: Stat[] = [
  { value: 3, suffix: '+', label: 'AI Applications Built', icon: Brain },
  { value: 5, suffix: '+', label: 'Full Stack Deployments', icon: Rocket },
  { value: 4, suffix: '+', label: 'LLM Integrations', icon: Sparkles },
  { value: 2, suffix: '+', label: 'Computer Vision Solutions', icon: Eye },
  { value: 3, suffix: '+', label: 'Real-world Automation Projects', icon: Zap },
];

/* ── Recruiter bullets ── */
const recruiterPoints = [
  'AI Engineer with hands-on LLM and RAG experience',
  'Full Stack Developer: React, Next.js, FastAPI, Node.js',
  'Built production-grade AI applications from scratch',
  'Strong in Generative AI, Computer Vision, and Automation',
  'Open to Software Engineering, AI Engineering, and Full Stack roles',
];

/* ── Animation variants ── */
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number] },
  },
};

const bulletVariants = {
  hidden: { opacity: 0, x: -16 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' as const },
  },
};

/* ── Stat Card ── */
function StatCard({ stat }: { stat: Stat }) {
  const { count, ref } = useCounter(stat.value);
  const Icon = stat.icon;

  return (
    <motion.div variants={cardVariants} className="glass-card p-6 text-center flex flex-col items-center gap-3">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
        <Icon size={24} strokeWidth={1.8} />
      </div>
      <span ref={ref} className="text-4xl font-bold gradient-text tracking-tight">
        {count}{stat.suffix}
      </span>
      <p className="text-sm text-text-secondary leading-snug">{stat.label}</p>
    </motion.div>
  );
}

/* ── Main Component ── */
export default function Achievements() {
  return (
    <section id="achievements" className="section-padding relative">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute left-1/2 top-1/4 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-accent/[0.04] blur-[120px]" />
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
          <h2 className="section-heading gradient-text mb-4">
            Achievements &amp; Impact
          </h2>
          <p className="section-subheading mx-auto">
            Measurable outcomes from building AI-powered products and full-stack systems
          </p>
        </motion.div>

        {/* ── Stat Cards Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 mb-12"
        >
          {stats.map((stat) => (
            <StatCard key={stat.label} stat={stat} />
          ))}
        </motion.div>

        {/* ── Recruiter Quick Summary ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
          className="glass-card gradient-border p-8 md:p-10"
        >
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-8">
            {/* Left: content */}
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <UserCheck size={20} strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-semibold text-text-primary">
                  Quick Summary for Recruiters
                </h3>
              </div>

              <motion.ul
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                className="space-y-3"
              >
                {recruiterPoints.map((point) => (
                  <motion.li
                    key={point}
                    variants={bulletVariants}
                    className="flex items-start gap-3 text-text-secondary text-[0.925rem] leading-relaxed"
                  >
                    <CheckCircle2
                      size={18}
                      strokeWidth={1.8}
                      className="mt-0.5 shrink-0 text-accent"
                    />
                    <span>{point}</span>
                  </motion.li>
                ))}
              </motion.ul>
            </div>

            {/* Right: availability badge */}
            <div className="flex md:flex-col items-center gap-4 md:items-end md:pt-2">
              <div className="status-badge">
                <span className="dot" />
                Open to Opportunities
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
