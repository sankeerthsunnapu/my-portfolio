'use client'

import { cn } from '@/lib/utils'
import type { ReactNode } from 'react'

interface BadgeProps {
  children: ReactNode
  variant?: 'default' | 'primary' | 'secondary' | 'success' | 'warning'
  size?: 'sm' | 'md'
  className?: string
}

export function Badge({
  children,
  variant = 'default',
  size = 'sm',
  className,
}: BadgeProps) {
  const variants = {
    default:
      'bg-white/5 text-text-secondary border border-white/10 hover:border-indigo-500/30 hover:text-indigo-300 transition-colors duration-200',
    primary:
      'bg-indigo-500/15 text-indigo-300 border border-indigo-500/30',
    secondary:
      'bg-violet-500/15 text-violet-300 border border-violet-500/30',
    success:
      'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30',
    warning:
      'bg-amber-500/15 text-amber-300 border border-amber-500/30',
  }

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full font-medium',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </span>
  )
}
