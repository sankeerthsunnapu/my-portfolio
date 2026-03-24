'use client'

import { useEffect, useState } from 'react'
import { motion, type Variants } from 'motion/react'
import { personal } from '@/data/personal'
import { Button } from '@/components/ui/Button'

const TITLES = [
  'AI/ML Engineer',
  'Data Scientist',
  'NLP Specialist',
  'Backend Developer',
]

function TypewriterTitle() {
  const [index, setIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = TITLES[index]
    let timeout: ReturnType<typeof setTimeout>

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000)
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (deleting && displayed.length === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % TITLES.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, deleting, index])

  return (
    <span className="text-indigo-400 font-mono">
      {displayed}
      <span className="typing-cursor" />
    </span>
  )
}

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'circOut' } },
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
    >
      {/* Hero gradient glow */}
      <div className="pointer-events-none absolute inset-0 hero-glow" />

      {/* Floating orbs */}
      <div className="orb orb-primary w-96 h-96 -top-32 -left-32 opacity-40 animate-float" />
      <div
        className="orb orb-secondary w-80 h-80 top-1/3 -right-24 opacity-30"
        style={{ animationDelay: '2s' }}
      />
      <div
        className="orb orb-accent w-64 h-64 bottom-24 left-1/4 opacity-25 animate-float"
        style={{ animationDelay: '4s' }}
      />

      <div className="section-container relative z-10 pt-24 pb-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center max-w-4xl mx-auto"
        >
          {/* Status badge */}
          <motion.div variants={itemVariants} className="flex justify-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-emerald-400 bg-emerald-400/10 border border-emerald-400/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Open to opportunities · Hyderabad, India
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight mb-4"
          >
            <span className="gradient-text">{personal.name}</span>
          </motion.h1>

          {/* Dynamic title */}
          <motion.div
            variants={itemVariants}
            className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 h-10"
          >
            <TypewriterTitle />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-base sm:text-lg text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {personal.tagline}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              variant="primary"
              size="lg"
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              View Projects
            </Button>
            <Button variant="secondary" size="lg" href="/resume.pdf" external>
              Download Resume ↓
            </Button>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-col items-center gap-2"
          >
            <span className="text-xs text-text-muted tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-0.5 h-8 bg-gradient-to-b from-indigo-500/60 to-transparent rounded-full"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
