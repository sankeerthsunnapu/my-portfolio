'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { projects } from '@/data/projects'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import type { Project } from '@/types'

type Filter = 'all' | 'ml' | 'data' | 'backend'

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'All', value: 'all' },
  { label: 'ML / AI', value: 'ml' },
  { label: 'Data Engineering', value: 'data' },
  { label: 'Backend', value: 'backend' },
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="glass-card rounded-2xl p-6 flex flex-col h-full group"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          {project.featured && (
            <span className="inline-block mb-2 text-xs font-semibold text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2.5 py-0.5 rounded-full">
              ⭐ Featured
            </span>
          )}
          <h3 className="text-lg font-bold text-text-primary group-hover:text-white transition-colors duration-200">
            {project.title}
          </h3>
        </div>

      </div>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed mb-4 flex-1">
        {project.description}
      </p>

      {/* Metrics */}
      {project.metrics && project.metrics.length > 0 && (
        <div className="mb-4 space-y-1.5">
          {project.metrics.map((m) => (
            <div key={m} className="flex items-center gap-2 text-xs text-text-muted">
              <span className="w-1 h-1 rounded-full bg-indigo-400 shrink-0" />
              {m}
            </div>
          ))}
        </div>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5 mt-auto pt-4 border-t border-white/5">
        {project.tags.slice(0, 5).map((tag) => (
          <Badge key={tag} variant="default" size="sm">
            {tag}
          </Badge>
        ))}
      </div>
    </motion.article>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section id="projects" className="py-24 md:py-32 relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="section-container">
        <SectionHeading
          label="Projects"
          title="Featured"
          titleHighlight="Work"
          subtitle="A selection of machine learning, data engineering, and AI projects I've built."
        />

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {FILTERS.map((f) => (
            <button
              key={f.value}
              onClick={() => setActiveFilter(f.value)}
              className={`px-5 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                activeFilter === f.value
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                  : 'bg-white/5 text-text-secondary border border-white/10 hover:border-indigo-500/30 hover:text-text-primary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* Cards grid */}
        <motion.div layout className="grid sm:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>


      </div>
    </section>
  )
}
