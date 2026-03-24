'use client'

import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { personal } from '@/data/personal'
import { SectionHeading } from '@/components/ui/SectionHeading'

const focusAreas = [
  { icon: '🤖', label: 'Generative AI & LLMs' },
  { icon: '🔍', label: 'Semantic Search' },
  { icon: '📊', label: 'Data Pipelines' },
  { icon: '🧠', label: 'NLP & ML Systems' },
  { icon: '⚡', label: 'REST API Development' },
  { icon: '🗄️', label: 'Vector Databases' },
]

function StatCard({ value, label, delay }: { value: string; label: string; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center justify-center p-5 rounded-2xl bg-white/3 border border-white/8 hover:border-indigo-500/30 transition-colors duration-300"
    >
      <span className="text-3xl font-black gradient-text">{value}</span>
      <span className="text-xs text-text-muted mt-1 text-center">{label}</span>
    </motion.div>
  )
}

export function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" ref={ref} className="py-24 md:py-32 relative">
      <div className="section-container">
        <SectionHeading
          label="About Me"
          title="Who I"
          titleHighlight="Am"
          subtitle="A passionate engineer bridging the gap between intelligent algorithms and real-world impact."
        />

        <div className="grid lg:grid-cols-5 gap-12 items-start mt-4">
          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'circOut' }}
            className="lg:col-span-3 space-y-6"
          >
            {personal.about.map((para, i) => (
              <p key={i} className="text-text-secondary leading-relaxed text-base md:text-lg">
                {para}
              </p>
            ))}

            {/* Focus areas */}
            <div className="pt-4">
              <p className="text-sm font-semibold text-text-primary mb-4 uppercase tracking-widest">
                Focus Areas
              </p>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm text-text-secondary bg-white/4 border border-white/8 hover:border-indigo-500/30 hover:text-indigo-300 transition-all duration-200"
                  >
                    <span>{area.icon}</span>
                    {area.label}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Stats + visual column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.15, ease: 'circOut' }}
            className="lg:col-span-2 space-y-4"
          >
            {/* Avatar card */}
            <div className="glass-card rounded-2xl p-6 text-center">
              <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-3xl font-black text-white shadow-xl shadow-indigo-500/30">
                SS
              </div>
              <h3 className="font-bold text-lg text-text-primary">{personal.name}</h3>
              <p className="text-sm text-text-secondary mt-1">{personal.title}</p>
              <div className="flex items-center justify-center gap-1.5 mt-2 text-xs text-text-muted">
                <span>📍</span>
                <span>{personal.location}</span>
              </div>
              <div className="mt-4 flex justify-center gap-3">
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs text-indigo-400 border border-indigo-500/30 rounded-lg hover:bg-indigo-500/10 transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 text-xs text-text-secondary border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-3">
              {personal.stats.map((stat, i) => (
                <StatCard key={stat.label} value={stat.value} label={stat.label} delay={0.2 + i * 0.1} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
