'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { personal } from '@/data/personal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const contactLinks = [
  {
    icon: '✉️',
    label: 'Email',
    value: personal.email,
    href: `mailto:${personal.email}`,
    external: false,
  },
  {
    icon: '📞',
    label: 'Phone',
    value: personal.phone,
    href: `tel:${personal.phone.replace(/\s/g, '')}`,
    external: false,
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/sankeerth-sunnapu',
    href: personal.linkedin,
    external: true,
  },
  {
    icon: '📍',
    label: 'Location',
    value: personal.location,
    href: null,
    external: false,
  },
]

export function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 md:py-32 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      {/* Bottom glow */}
      <div className="orb orb-primary w-96 h-96 -bottom-32 left-1/2 -translate-x-1/2 opacity-20 pointer-events-none" />

      <div className="section-container relative z-10">
        <SectionHeading
          label="Contact"
          title="Let's"
          titleHighlight="Connect"
          subtitle="I'm always open to discussing new opportunities, collaborations, or just a good AI conversation."
        />

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {contactLinks.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass-card rounded-2xl p-4 flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-lg shrink-0">
                  {item.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-text-muted">{item.label}</p>
                  {item.href ? (
                    <a
                      href={item.href}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      className="text-sm font-medium text-text-primary hover:text-indigo-400 transition-colors duration-200 truncate block"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-sm font-medium text-text-secondary truncate">{item.value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card rounded-2xl p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                Ready to collaborate?
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                Whether you have an AI project in mind, want to discuss ML architecture, or are
                looking for a passionate engineer — I&apos;d love to hear from you.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${personal.email}`}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:-translate-y-0.5 transition-all duration-200"
              >
                Send an Email ✉️
              </a>

              <button
                onClick={copyEmail}
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-white/10 text-text-secondary text-sm font-medium hover:border-indigo-500/30 hover:text-indigo-400 transition-all duration-200"
              >
                {copied ? '✓ Copied!' : 'Copy Email Address 📋'}
              </button>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full px-5 py-3 rounded-xl border border-white/10 text-text-secondary text-sm font-medium hover:border-indigo-500/30 hover:text-indigo-400 transition-all duration-200"
              >
                Connect on LinkedIn →
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
