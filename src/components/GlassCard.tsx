import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from './cn'

export type GlassCardVariant = 'default' | 'elevated' | 'subtle'
export type GlassCardPadding = 'none' | 'sm' | 'md' | 'lg'

export interface GlassCardProps extends HTMLAttributes<HTMLElement> {
  as?: 'article' | 'div' | 'li' | 'section'
  variant?: GlassCardVariant
  interactive?: boolean
  padding?: GlassCardPadding
  children: ReactNode
}

const VARIANT_CLASSES: Record<GlassCardVariant, string> = {
  default: 'surface-glass',
  elevated: 'surface-glass border-[var(--border-default)] bg-[var(--surface-glass-elevated)]',
  subtle: 'bg-bg-card/45 border border-[var(--border-subtle)] backdrop-blur-sm',
}

const PADDING_CLASSES: Record<GlassCardPadding, string> = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

export function GlassCard({
  as: Component = 'article',
  variant = 'default',
  interactive = false,
  padding = 'md',
  className,
  children,
  ...rest
}: GlassCardProps) {
  return (
    <Component
      className={cn(
        'rounded-[var(--radius-card)]',
        VARIANT_CLASSES[variant],
        interactive && 'surface-glass-interactive',
        PADDING_CLASSES[padding],
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  )
}
