'use client';

import { motion } from 'framer-motion';
import { Mail, Heart, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './icons';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  {
    icon: GithubIcon,
    href: 'https://github.com/Codewith-adarsh',
    label: 'GitHub',
  },
  {
    icon: LinkedinIcon,
    href: 'https://www.linkedin.com/in/adarsh-yadav-289197360/',
    label: 'LinkedIn',
  },
  {
    icon: Mail,
    href: 'mailto:codewithadarsh0@gmail.com',
    label: 'Email',
  },
];

export default function Footer() {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.footer
      className="relative border-t border-border"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {/* Gradient line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container-custom mx-auto px-6 py-12">
        <div className="grid gap-10 md:grid-cols-3 md:items-start">
          {/* Brand */}
          <div>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-2xl font-bold gradient-text"
            >
              AY
            </a>
            <p className="mt-2 text-sm text-text-secondary leading-relaxed">
              AI Engineer & Full Stack Developer
            </p>
            <p className="mt-1 text-xs text-text-muted">
              Building intelligent systems that solve real problems.
            </p>
          </div>

          {/* Quick Nav */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4">
              Quick Links
            </p>
            <ul className="flex flex-wrap gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-text-secondary hover:text-primary transition-colors inline-flex items-center gap-1 group"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div className="md:text-right">
            <p className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4">
              Connect
            </p>
            <div className="flex gap-3 md:justify-end">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex items-center justify-center w-10 h-10 rounded-lg bg-white/[0.03] border border-white/[0.06] text-text-secondary hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-text-muted flex items-center gap-1">
            © {new Date().getFullYear()} Adarsh Yadav. Built with Next.js &
            <Heart className="h-3 w-3 text-red-400 fill-red-400 inline" />
          </p>
          <p className="text-xs text-text-muted">
            Designed & developed by Adarsh Yadav
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
