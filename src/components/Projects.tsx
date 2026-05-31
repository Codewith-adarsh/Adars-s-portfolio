'use client';

import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Sparkles,
  ArrowUpRight,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { GithubIcon } from './icons';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

interface Project {
  number: string;
  title: string;
  tech: string[];
  description: string;
  features: string[];
  highlight: string;
  highlightColor: string;
  comingSoon?: boolean;
  workflow?: string[];
}

const PROJECTS: Project[] = [
  {
    number: '01',
    title: 'Manage One AI',
    tech: ['Python', 'FastAPI', 'Next.js', 'Gemini API', 'MySQL', 'Tailwind CSS'],
    description:
      'An AI-powered task management platform that converts natural language inputs into actionable workflows.',
    features: [
      'AI-generated task creation',
      'Smart workflow prioritization',
      'Productivity insights',
      'Gemini API integration',
      'Secure authentication',
      'Real-time dashboard',
    ],
    highlight: 'Production-grade AI Application',
    highlightColor: 'from-indigo-500 to-cyan-500',
  },
  {
    number: '02',
    title: 'Solar AI Rooftop Analyzer',
    tech: ['Python', 'OpenCV', 'Gemini API', 'MongoDB', 'Streamlit'],
    description:
      'AI-powered rooftop solar feasibility analyzer that automatically identifies optimal solar panel placement zones using computer vision.',
    features: [
      'OpenCV segmentation',
      'Rooftop detection',
      'Contour analysis',
      'AI-powered feasibility reports',
      'Energy estimation',
      'MongoDB integration',
    ],
    highlight: '~85% Rooftop Detection Accuracy',
    highlightColor: 'from-amber-500 to-orange-500',
  },
  {
    number: '03',
    title: 'ESG Data Ingestion & Verification Platform',
    tech: ['React', 'TypeScript', 'FastAPI', 'MySQL', 'JWT Authentication'],
    description:
      'Enterprise-grade ESG data ingestion platform designed to streamline sustainability reporting workflows.',
    features: [
      'CSV ingestion pipeline',
      'Data validation',
      'Batch processing',
      'Audit trail system',
      'Authentication',
      'ESG compliance workflow',
    ],
    highlight: 'Enterprise-grade System',
    highlightColor: 'from-emerald-500 to-teal-500',
    workflow: ['Upload CSV', 'Validation', 'Processing', 'Flagged Review', 'Approval', 'Audit'],
  },
  {
    number: '04',
    title: 'AI College Counselor & Choice Filling Generator',
    tech: ['React', 'FastAPI', 'Gemini API', 'ChromaDB', 'RAG'],
    description:
      'AI-powered college counseling assistant that helps students identify suitable colleges and generate optimized choice-filling strategies using rank data and Retrieval-Augmented Generation.',
    features: [
      'College recommendations',
      'Rank analysis',
      'Category-aware predictions',
      'Choice filling generation',
      'RAG-based assistant',
      'PDF knowledge retrieval',
    ],
    highlight: 'Solving a Real Problem',
    highlightColor: 'from-violet-500 to-purple-500',
    comingSoon: true,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="container-custom mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-heading">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subheading mx-auto mt-4">
            Real-world applications built with modern tech stacks
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid gap-8 md:grid-cols-2"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {PROJECTS.map((project) => (
            <motion.article
              key={project.number}
              variants={cardVariants}
              className="glass-card relative p-6 sm:p-8 group"
            >
              {/* Project number + Coming Soon badge */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-mono font-semibold tracking-widest text-text-muted uppercase"
                  style={{ letterSpacing: '0.15em' }}
                >
                  Project {project.number}
                </span>
                {project.comingSoon && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
                    <Clock className="h-3 w-3" />
                    Coming Soon
                  </span>
                )}
              </div>

              {/* Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-text-primary mb-3 group-hover:text-white transition-colors">
                {project.title}
              </h3>

              {/* Tech stack pills */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-primary/8 text-indigo-300 border border-primary/15"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-text-secondary mb-5">
                {project.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-text-secondary">
                    <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-400 shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>

              {/* Workflow (ESG project only) */}
              {project.workflow && (
                <div className="mb-6 p-4 rounded-lg bg-white/[0.02] border border-white/[0.05]">
                  <p className="text-xs font-medium text-text-muted mb-2 uppercase tracking-wider">
                    Key Workflow
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5 text-xs text-text-secondary">
                    {project.workflow.map((step, i) => (
                      <span key={step} className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 rounded bg-primary/10 text-indigo-300 font-medium">
                          {step}
                        </span>
                        {i < project.workflow!.length - 1 && (
                          <span className="text-text-muted">→</span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Highlight Badge */}
              <div className="flex items-center justify-between">
                <div className="inline-flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-amber-400" />
                  <span
                    className={`text-sm font-semibold bg-gradient-to-r ${project.highlightColor} bg-clip-text text-transparent`}
                  >
                    {project.highlight}
                  </span>
                </div>

                {!project.comingSoon && (
                  <div className="flex items-center gap-2">
                    <button className="p-2 rounded-lg text-text-muted hover:text-primary hover:bg-primary/10 transition-colors">
                      <GithubIcon className="h-4 w-4" />
                    </button>
                    <button className="p-2 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-colors">
                      <ExternalLink className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Hover gradient overlay */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-primary/[0.03] to-accent/[0.03]" />
            </motion.article>
          ))}
        </motion.div>

        {/* View more hint */}
        <motion.div
          className="flex justify-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <a
            href="https://github.com/Codewith-adarsh"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GithubIcon className="h-4 w-4" />
            View More on GitHub
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
