'use client';

import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Download,
  ExternalLink,
  Send,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

interface ContactItem {
  icon: any;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

interface SocialLink {
  icon: any;
  label: string;
  href: string;
  username: string;
}

const contactInfo: ContactItem[] = [
  {
    icon: Mail,
    label: 'Email',
    value: 'codewithadarsh0@gmail.com',
    href: 'mailto:codewithadarsh0@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 7376321438',
    href: 'tel:+917376321438',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Lucknow, India',
  },
];

const socialLinks: SocialLink[] = [
  {
    icon: GithubIcon,
    label: 'GitHub',
    href: 'https://github.com/Codewith-adarsh',
    username: 'Codewith-adarsh',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/adarsh-yadav-289197360/',
    username: 'Adarsh Yadav',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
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

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  },
};

export default function Contact() {
  return (
    <section id="contact" className="section-padding relative">
      {/* Subtle background glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute left-1/4 top-1/3 -translate-x-1/2 h-[400px] w-[500px] rounded-full bg-primary/[0.04] blur-[120px]" />
        <div className="absolute right-1/4 bottom-1/3 translate-x-1/2 h-[350px] w-[450px] rounded-full bg-accent/[0.03] blur-[120px]" />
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
            Let&apos;s Connect
          </h2>
          <p className="section-subheading mx-auto">
            Interested in working together? I&apos;d love to hear from you.
          </p>
        </motion.div>

        {/* ── Two Column Layout ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid gap-8 md:grid-cols-2"
        >
          {/* Left Column – Contact Info */}
          <motion.div variants={cardVariants} className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
              <Send size={18} className="text-primary" />
              Get in Touch
            </h3>

            {contactInfo.map((item) => {
              const Icon = item.icon;
              const content = (
                <motion.div
                  key={item.label}
                  variants={itemVariants}
                  className="glass-card p-5 flex items-center gap-4 group"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-[0.95rem] font-medium text-text-primary truncate">
                      {item.value}
                    </p>
                  </div>
                  {item.href && (
                    <ExternalLink
                      size={16}
                      className="shrink-0 text-text-muted opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  )}
                </motion.div>
              );

              if (item.href) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="no-underline"
                  >
                    {content}
                  </a>
                );
              }

              return content;
            })}
          </motion.div>

          {/* Right Column – Social Links */}
          <motion.div variants={cardVariants} className="flex flex-col gap-4">
            <h3 className="text-lg font-semibold text-text-primary mb-2 flex items-center gap-2">
              <ExternalLink size={18} className="text-accent" />
              Find Me Online
            </h3>

            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="no-underline"
                >
                  <motion.div
                    variants={itemVariants}
                    className="glass-card p-5 flex items-center gap-4 group"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent/20">
                      <Icon size={22} strokeWidth={1.8} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-0.5">
                        {link.label}
                      </p>
                      <p className="text-[0.95rem] font-medium text-text-primary truncate">
                        {link.username}
                      </p>
                    </div>
                    <ExternalLink
                      size={16}
                      className="shrink-0 text-text-muted opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  </motion.div>
                </a>
              );
            })}

            {/* Availability Status */}
            <motion.div
              variants={itemVariants}
              className="glass-card p-5 mt-2"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="status-badge">
                  <span className="dot" />
                  Available
                </span>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                Open to{' '}
                <span className="text-primary font-medium">Software Engineering</span>,{' '}
                <span className="text-primary font-medium">Full Stack Development</span>,{' '}
                <span className="text-accent font-medium">AI Engineer</span>, and{' '}
                <span className="text-accent font-medium">Generative AI</span>{' '}
                Opportunities
              </p>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* ── Resume Download Button ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          className="mt-12 flex justify-center"
        >
          <a
            href="/resume.pdf"
            download
            className="btn-primary"
          >
            <span className="flex items-center gap-2">
              <Download size={18} />
              Download Resume
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
