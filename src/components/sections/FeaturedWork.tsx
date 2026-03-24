'use client'

import { motion } from 'motion/react'
import { projects } from '@/data/projects'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'

const featured = projects.filter((p) => p.featured)

const highlights = [
  { icon: '🤖', title: 'LLM Applications', desc: 'RAG pipelines, semantic search, and chatbot systems using LangChain and OpenAI API' },
  { icon: '📊', title: 'ML at Scale', desc: 'End-to-end pipelines from raw data to deployed models with rigorous evaluation' },
  { icon: '⚡', title: 'Production APIs', desc: 'Flask REST APIs serving AI features with Docker, CI/CD, and monitoring' },
]

export function FeaturedWork() {
  return (
    <section id="featured" className="py-24 md:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-transparent to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="section-container relative z-10">
        <SectionHeading
          label="Featured Work"
          title="What I"
          titleHighlight="Build"
          subtitle="A snapshot of the high-impact AI and data engineering work I'm most proud of."
        />

        {/* Highlight pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-4 mb-14"
        >
          {highlights.map((h, i) => (
            <motion.div
              key={h.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-5 text-center group"
            >
              <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {h.icon}
              </div>
              <h3 className="font-semibold text-text-primary mb-2">{h.title}</h3>
              <p className="text-xs text-text-secondary leading-relaxed">{h.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Featured project cards */}
        <div className="space-y-6">
          {featured.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass-card rounded-2xl p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                {/* Number */}
                <div className="hidden md:flex w-12 h-12 rounded-2xl bg-indigo-500/15 border border-indigo-500/20 items-center justify-center shrink-0">
                  <span className="gradient-text font-black text-lg">0{i + 1}</span>
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-text-primary">{project.title}</h3>
                    <span className="text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">
                      ⭐ Featured
                    </span>
                  </div>

                  <p className="text-text-secondary mb-4 leading-relaxed">
                    {project.longDescription}
                  </p>

                  {/* Metrics */}
                  {project.metrics && (
                    <div className="flex flex-wrap gap-3 mb-4">
                      {project.metrics.map((m) => (
                        <span
                          key={m}
                          className="text-xs font-medium text-emerald-300 bg-emerald-400/10 border border-emerald-400/20 px-3 py-1 rounded-full"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="default" size="sm">{tag}</Badge>
                    ))}
                  </div>
                </div>


              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
