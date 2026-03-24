'use client'

import { motion } from 'motion/react'
import { experiences } from '@/data/experience'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-violet-500/30 to-transparent" />

      <div className="section-container">
        <SectionHeading
          label="Experience"
          title="Work"
          titleHighlight="History"
          subtitle="Real-world impact through engineering roles where I built and shipped production systems."
        />

        <div className="relative max-w-3xl mx-auto">
          {/* Timeline vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px timeline-line hidden sm:block" />

          {experiences.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative sm:pl-16 mb-10 last:mb-0"
            >
              {/* Timeline dot */}
              <div className="hidden sm:flex absolute left-3.5 top-5 -translate-x-1/2 -translate-y-1/2 items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/40 z-10">
                <div className="w-2 h-2 rounded-full bg-white" />
              </div>

              <div className="glass-card rounded-2xl p-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-bold text-text-primary">{exp.role}</h3>
                      {exp.current && (
                        <span className="px-2 py-0.5 text-xs rounded-full bg-emerald-400/10 text-emerald-400 border border-emerald-400/20">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-indigo-400 font-semibold">
                      <span>{exp.company}</span>
                      <span className="text-text-muted">·</span>
                      <span className="text-text-muted font-normal">{exp.location}</span>
                    </div>
                  </div>
                  <span className="text-xs text-text-muted bg-white/5 px-3 py-1.5 rounded-full border border-white/8 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>

                {/* Bullets */}
                <ul className="space-y-2.5 mb-5">
                  {exp.description.map((point, j) => (
                    <li key={j} className="flex items-start gap-2.5 text-sm text-text-secondary">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/5">
                  {exp.tags.map((tag) => (
                    <Badge key={tag} variant="default" size="sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
