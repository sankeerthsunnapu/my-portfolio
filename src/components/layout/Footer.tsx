'use client'

import { motion } from 'motion/react'
import { personal } from '@/data/personal'

const links = [
  { label: 'Email', href: `mailto:${personal.email}` },
  { label: 'LinkedIn', href: personal.linkedin, external: true },
  { label: 'GitHub', href: personal.github, external: true },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-background/50 backdrop-blur-sm">
      <div className="section-container py-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between gap-6"
        >
          {/* Logo + tagline */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs">
              SS
            </div>
            <div>
              <p className="text-sm font-semibold text-text-primary">{personal.name}</p>
              <p className="text-xs text-text-muted">{personal.title}</p>
            </div>
          </div>

          {/* Links */}
          <nav className="flex items-center gap-6">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noopener noreferrer' : undefined}
                className="text-sm text-text-secondary hover:text-indigo-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <p className="text-xs text-text-muted">
            © {year} {personal.name}. Built with Next.js & Tailwind.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
