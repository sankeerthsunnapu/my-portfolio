'use client'

import { motion } from 'motion/react'
import { certifications } from '@/data/experience'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Certifications() {
  return (
    <section id="certifications" className="py-16 md:py-24 relative">
      <div className="section-container">
        <SectionHeading
          label="Certifications"
          title="Professional"
          titleHighlight="Certifications"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 flex items-center gap-4 group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 border border-amber-500/20 flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform duration-300">
                {cert.icon}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-text-primary leading-tight">{cert.title}</h3>
                <p className="text-xs text-indigo-400 mt-0.5">{cert.issuer}</p>
                <p className="text-xs text-text-muted mt-0.5">{cert.year}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
