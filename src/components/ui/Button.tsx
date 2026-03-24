'use client'

import { cn } from '@/lib/utils'
import { motion } from 'motion/react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  icon?: ReactNode
  href?: string
  external?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  icon,
  href,
  external,
  className,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 disabled:opacity-50 disabled:pointer-events-none select-none'

  const variants = {
    primary:
      'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.03] hover:-translate-y-0.5 active:scale-100',
    secondary:
      'bg-surface-2 text-text-primary border border-white/10 hover:border-indigo-500/40 hover:bg-surface hover:scale-[1.03] active:scale-100',
    outline:
      'border border-indigo-500/40 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-400 hover:scale-[1.02] active:scale-100',
    ghost:
      'text-text-secondary hover:text-text-primary hover:bg-white/5 hover:scale-[1.02] active:scale-100',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  }

  const classes = cn(base, variants[variant], sizes[size], className)

  if (href) {
    return (
      <motion.a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={classes}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {icon && <span className="shrink-0">{icon}</span>}
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      className={classes}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      {...(props as object)}
    >
      {icon && <span className="shrink-0">{icon}</span>}
      {children}
    </motion.button>
  )
}
