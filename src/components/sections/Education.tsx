'use client'

import { motion } from 'motion/react'
import { educationList } from '@/data/experience'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Education() {
  return (
    <section id="education" className="py-16 md:py-24 relative">
      <div className="section-container">
        <SectionHeading
          label="Education"
          title="Academic"
          titleHighlight="Background"
          subtitle="Foundation in data science and engineering principles."
        />

        <div className="flex flex-col gap-6 max-w-2xl mx-auto">
          {educationList.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/20 flex items-center justify-center text-2xl shrink-0">
                  🎓
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <h3 className="font-bold text-text-primary">{edu.degree}</h3>
                    <span className="text-xs text-text-muted bg-white/5 px-3 py-1 rounded-full border border-white/8 whitespace-nowrap shrink-0">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-indigo-400 mb-2">{edu.institution}</p>
                  {edu.description && (
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
