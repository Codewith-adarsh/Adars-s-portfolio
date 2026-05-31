'use client';

import { motion } from 'framer-motion';
import {
  Code2,
  Brain,
  Eye,
  Monitor,
  Server,
  Database,
  Search,
  BookOpen,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface SkillCategory {
  icon: LucideIcon;
  title: string;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    icon: Code2,
    title: 'Programming Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'Java', 'SQL', 'HTML', 'CSS'],
  },
  {
    icon: Brain,
    title: 'AI / Generative AI',
    skills: [
      'LLMs',
      'RAG',
      'Gemini API',
      'Prompt Engineering',
      'Agentic AI',
      'AI Automation',
      'AI Workflows',
      'Context Engineering',
      'LLM App Dev',
    ],
  },
  {
    icon: Eye,
    title: 'ML & Computer Vision',
    skills: ['OpenCV', 'Image Processing', 'Computer Vision', 'Feature Extraction'],
  },
  {
    icon: Monitor,
    title: 'Frontend',
    skills: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
  },
  {
    icon: Server,
    title: 'Backend',
    skills: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'JWT Auth', 'API Integration'],
  },
  {
    icon: Database,
    title: 'Databases',
    skills: ['MySQL', 'MongoDB', 'Firebase'],
  },
  {
    icon: Search,
    title: 'Vector DB & Search',
    skills: ['ChromaDB', 'Semantic Search', 'Vector Embeddings', 'Knowledge Retrieval'],
  },
  {
    icon: BookOpen,
    title: 'Core CS',
    skills: ['DSA', 'DBMS', 'OOP', 'OS', 'Computer Networks'],
  },
  {
    icon: Wrench,
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Vercel', 'Postman', 'VS Code', 'Docker'],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
    },
  },
};

const tagVariants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, ease: 'easeOut' as const },
  },
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-1/3 -translate-x-1/2 h-[500px] w-[700px] rounded-full bg-primary/[0.04] blur-[120px]" />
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
            Technical Arsenal
          </h2>
          <p className="section-subheading mx-auto">
            Technologies and tools I use to build intelligent systems
          </p>
        </motion.div>

        {/* ── Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                variants={cardVariants}
                className="glass-card p-6 flex flex-col gap-4"
              >
                {/* Card header */}
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-[0.95rem] font-semibold text-text-primary leading-snug">
                    {category.title}
                  </h3>
                </div>

                {/* Skill tags */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex flex-wrap gap-2"
                >
                  {category.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={tagVariants}
                      className="skill-tag cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
