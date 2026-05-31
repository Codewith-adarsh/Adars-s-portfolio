'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
  Brain,
  Code2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

/* ───────── animation variants ───────── */
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  },
};

const floatVariants = {
  animate: (i: number) => ({
    y: [0, -15, 0],
    x: [0, 8, 0],
    rotate: [0, 5, 0],
    transition: {
      duration: 6 + i * 2,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  }),
};

/* ───────── constants ───────── */
const ROLES = ['AI Engineer', 'Full Stack Developer', 'Generative AI Enthusiast'];

const TECH_STACK = [
  'Python',
  'TypeScript',
  'React',
  'Next.js',
  'FastAPI',
  'LangChain',
  'LLMs',
  'RAG',
  'Docker',
  'AWS',
];

/* ───────── particles data (static positions) ───────── */
const PARTICLES = [
  { size: 4, x: '10%', y: '20%', color: '#6366f1', duration: 7 },
  { size: 6, x: '85%', y: '15%', color: '#06b6d4', duration: 9 },
  { size: 3, x: '70%', y: '75%', color: '#818cf8', duration: 8 },
  { size: 5, x: '20%', y: '80%', color: '#06b6d4', duration: 10 },
  { size: 3, x: '50%', y: '10%', color: '#6366f1', duration: 6 },
  { size: 4, x: '90%', y: '55%', color: '#818cf8', duration: 11 },
  { size: 5, x: '5%', y: '50%', color: '#06b6d4', duration: 8 },
  { size: 3, x: '40%', y: '90%', color: '#6366f1', duration: 9 },
];

/* ───────── typing hook ───────── */
function useTypingEffect(words: string[], typingSpeed = 80, deletingSpeed = 50, pauseDuration = 2000) {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const tick = useCallback(() => {
    const currentWord = words[wordIndex];

    if (!isDeleting) {
      setDisplayText(currentWord.slice(0, displayText.length + 1));
      if (displayText.length + 1 === currentWord.length) {
        setTimeout(() => setIsDeleting(true), pauseDuration);
        return;
      }
    } else {
      setDisplayText(currentWord.slice(0, displayText.length - 1));
      if (displayText.length - 1 === 0) {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }
    }
  }, [displayText, isDeleting, wordIndex, words, pauseDuration]);

  useEffect(() => {
    const speed = isDeleting ? deletingSpeed : typingSpeed;
    const timer = setTimeout(tick, speed);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, deletingSpeed, typingSpeed]);

  return displayText;
}

/* ═══════════════════════════════════════════
   HERO COMPONENT
   ═══════════════════════════════════════════ */
export default function Hero() {
  const typedRole = useTypingEffect(ROLES);

  return (
    <section
      id="hero"
      className="hero-bg grid-bg relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* ── background particles ── */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="particle"
          style={{
            width: p.size,
            height: p.size,
            left: p.x,
            top: p.y,
            background: p.color,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* ── decorative floating orbs (large blurred gradients) ── */}
      <motion.div
        className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-primary/10 blur-[100px]"
        animate={{ scale: [1, 1.2, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-24 bottom-1/4 h-64 w-64 rounded-full bg-accent/10 blur-[100px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* ── decorative AI-themed SVGs (floating) ── */}
      {/* Neural network node cluster — top-right */}
      <motion.svg
        custom={0}
        variants={floatVariants}
        animate="animate"
        className="pointer-events-none absolute right-[8%] top-[15%] hidden opacity-20 lg:block"
        width="120"
        height="120"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="30" cy="30" r="6" stroke="#6366f1" strokeWidth="1.5" />
        <circle cx="90" cy="30" r="6" stroke="#06b6d4" strokeWidth="1.5" />
        <circle cx="60" cy="80" r="6" stroke="#818cf8" strokeWidth="1.5" />
        <circle cx="60" cy="30" r="4" fill="#6366f1" fillOpacity="0.3" />
        <line x1="36" y1="30" x2="54" y2="30" stroke="#6366f1" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="66" y1="30" x2="84" y2="30" stroke="#06b6d4" strokeWidth="1" strokeOpacity="0.4" />
        <line x1="33" y1="35" x2="55" y2="75" stroke="#818cf8" strokeWidth="1" strokeOpacity="0.3" />
        <line x1="87" y1="35" x2="65" y2="75" stroke="#06b6d4" strokeWidth="1" strokeOpacity="0.3" />
      </motion.svg>

      {/* Code brackets — bottom-left */}
      <motion.svg
        custom={1}
        variants={floatVariants}
        animate="animate"
        className="pointer-events-none absolute bottom-[18%] left-[6%] hidden opacity-15 lg:block"
        width="80"
        height="100"
        viewBox="0 0 80 100"
        fill="none"
      >
        <text x="5" y="40" fill="#6366f1" fontSize="48" fontFamily="monospace" opacity="0.5">
          {'{ }'}
        </text>
        <text x="15" y="80" fill="#06b6d4" fontSize="30" fontFamily="monospace" opacity="0.3">
          {'< />'}
        </text>
      </motion.svg>

      {/* Orbiting dot — top-left area */}
      <motion.div
        className="pointer-events-none absolute left-[15%] top-[10%] hidden h-2 w-2 rounded-full bg-accent lg:block"
        animate={{
          rotate: 360,
          x: [0, 60, 0, -60, 0],
          y: [0, -40, 0, 40, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        style={{ opacity: 0.4 }}
      />

      {/* ── main content ── */}
      <div className="container-custom relative z-10 w-full px-6 pt-32 pb-24 md:pt-40 md:pb-32 flex items-center">
        <motion.div
          className="grid gap-12 lg:grid-cols-12 lg:gap-8 xl:gap-16 items-center w-full"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* LEFT SIDE (55%) */}
          <div className="flex flex-col items-start text-left lg:col-span-7 space-y-7 md:space-y-8">
            {/* status badge */}
            <motion.div variants={itemVariants} className="status-badge">
              <span className="dot" />
              Available for opportunities
            </motion.div>

            {/* main heading */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl font-extrabold tracking-tight sm:text-6xl md:text-7xl xl:text-[80px] leading-[1.08] text-white"
            >
              Hi, I&apos;m <br />
              <span className="gradient-text">Adarsh Yadav</span>
            </motion.h1>

            {/* role with typing effect */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-2.5 text-2xl font-bold text-text-primary md:text-3xl"
            >
              <span className="text-[#818cf8] font-mono font-semibold">&lt;/&gt;</span>
              <span>{typedRole}</span>
              <span className="typing-cursor" />
            </motion.div>

            {/* description */}
            <motion.p
              variants={itemVariants}
              className="max-w-xl text-base sm:text-lg leading-relaxed text-text-secondary"
            >
              Building intelligent AI-powered applications, scalable full-stack
              systems, and real-world automation solutions using LLMs, RAG, FastAPI,
              React, and modern cloud technologies.
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-3 sm:gap-4"
            >
              <a href="#projects" className="btn-primary !py-2 !px-4 !text-[14px]">
                <span className="flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" />
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </span>
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !py-2 !px-4 !text-[14px]"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>

              <a href="#contact" className="btn-ghost !py-2 !px-3 !text-[14px] font-semibold">
                <Mail className="h-4 w-4" />
                Contact Me
              </a>
            </motion.div>

            {/* social links */}
            <motion.div
              variants={itemVariants}
              className="flex items-center gap-6 pt-4 sm:pt-6"
            >
              <a
                href="https://github.com/Codewith-adarsh"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-white"
              >
                <GithubIcon className="h-5 w-5 text-text-muted transition-transform group-hover:scale-110 group-hover:text-white" size={20} />
                <span>GitHub</span>
              </a>
              <span className="h-4 w-px bg-white/10" />
              <a
                href="https://www.linkedin.com/in/adarsh-yadav-289197360/"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-white"
              >
                <LinkedinIcon className="h-5 w-5 text-text-muted transition-transform group-hover:scale-110 group-hover:text-white" size={20} />
                <span>LinkedIn</span>
              </a>
            </motion.div>

            {/* tech stack badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-4 w-full"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-text-muted">
                <Brain className="h-4 w-4 text-[#818cf8]" />
                Tech Stack
              </div>

              <div className="flex flex-wrap gap-2.5">
                {TECH_STACK.map((tech, i) => (
                  <motion.span
                    key={tech}
                    className="skill-tag !px-3.5 !py-1.5 !text-[13px] bg-white/[0.03] border border-white/[0.07] hover:bg-white/[0.06] hover:border-white/[0.15] text-[#c7d2fe] rounded-lg shadow-sm font-medium"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 1.2 + i * 0.06,
                      duration: 0.4,
                      ease: 'easeOut',
                    }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE (45%) */}
          <motion.div
            variants={itemVariants}
            className="flex justify-center lg:justify-end lg:col-span-5 w-full"
          >
            <div className="relative group w-full max-w-[380px] sm:max-w-[420px]">
              {/* Outer glow effect matching brand colors */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-[#6366f1] via-[#818cf8] to-[#06b6d4] opacity-35 blur-xl transition duration-1000 group-hover:opacity-55 group-hover:duration-200" />
              
              {/* Card border and container */}
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0f0f23]/60 p-4 backdrop-blur-md shadow-2xl">
                {/* Image Container with 3:4 portrait aspect ratio */}
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#151530]">
                  <img
                    src="/profile.jpg"
                    alt="Adarsh Yadav"
                    className="h-full w-full object-cover object-center transition duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Premium overlay gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050510]/80 via-transparent to-transparent opacity-90" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* ── scroll indicator ── */}
      <motion.div
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[0.65rem] uppercase tracking-[0.2em] text-text-muted">
          Scroll
        </span>
        <motion.div
          className="h-6 w-3.5 rounded-full border border-border-light"
          aria-hidden
        >
          <motion.div
            className="mx-auto mt-1 h-1.5 w-1.5 rounded-full bg-primary"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
