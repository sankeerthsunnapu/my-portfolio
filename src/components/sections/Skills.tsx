'use client'

import { motion } from 'motion/react'
import { skillGroups } from '@/data/skills'
import { SectionHeading } from '@/components/ui/SectionHeading'

function SkillBar({ name, level, delay }: { name: string; level?: number; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="group"
    >
      <div className="flex justify-between items-center mb-1.5">
        <span className="text-sm text-text-secondary group-hover:text-text-primary transition-colors duration-200">
          {name}
        </span>
        {level && (
          <span className="text-xs text-text-muted">{level}%</span>
        )}
      </div>
      {level && (
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: `${level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: delay + 0.2, ease: 'circOut' }}
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500"
          />
        </div>
      )}
    </motion.div>
  )
}

export function Skills() {
  return (
    <section id="skills" className="py-24 md:py-32 relative">
      {/* Subtle divider glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div className="section-container">
        <SectionHeading
          label="Skills"
          title="Technical"
          titleHighlight="Expertise"
          subtitle="A breadth of tools and technologies I work with to build intelligent, production-ready systems."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillGroups.map((group, gi) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: gi * 0.1 }}
              className="glass-card rounded-2xl p-6"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-500/20 flex items-center justify-center text-lg">
                  {group.icon}
                </div>
                <h3 className="font-semibold text-text-primary">{group.label}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-3">
                {group.skills.map((skill, si) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                    delay={gi * 0.1 + si * 0.05}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
