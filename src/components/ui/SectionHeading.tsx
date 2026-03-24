'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  label?: string
  title: string
  titleHighlight?: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
}

export function SectionHeading({
  label,
  title,
  titleHighlight,
  subtitle,
  align = 'center',
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' ? 'text-center' : 'text-left',
        className
      )}
    >
      {label && (
        <span className="inline-block mb-3 px-3 py-1 text-xs font-semibold tracking-widest uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full">
          {label}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary">
        {title}{' '}
        {titleHighlight && (
          <span className="gradient-text">{titleHighlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className={cn(
          'mt-4 text-base sm:text-lg text-text-secondary max-w-2xl',
          align === 'center' ? 'mx-auto' : ''
        )}>
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          'mt-4 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent',
          align === 'center' ? 'w-24 mx-auto' : 'w-24'
        )}
      />
    </motion.div>
  )
}
