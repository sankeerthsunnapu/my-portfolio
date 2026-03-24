'use client'

import { motion } from 'motion/react'
import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
  onClick?: () => void
}

export function Card({ children, className, hover = true, glow = false, onClick }: CardProps) {
  return (
    <motion.div
      onClick={onClick}
      className={cn(
        'rounded-2xl p-6',
        'bg-surface/60 backdrop-blur-md',
        'border border-white/5',
        hover && 'glass-card cursor-default',
        glow && 'glow-sm',
        className
      )}
      whileHover={hover ? { y: -4, borderColor: 'rgba(99,102,241,0.4)' } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
    >
      {children}
    </motion.div>
  )
}
