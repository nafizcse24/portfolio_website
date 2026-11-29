import type { ReactNode } from 'react'
import { cn } from './cn'

export type ContainerSize = 'narrow' | 'default' | 'wide'

export interface ContainerProps {
  size?: ContainerSize
  as?: 'div' | 'header' | 'footer' | 'nav'
  className?: string
  children: ReactNode
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  narrow: 'max-w-[var(--container-narrow)]',
  default: 'max-w-[var(--container-max)]',
  wide: 'max-w-[var(--container-wide)]',
}

export function Container({
  size = 'default',
  as: Component = 'div',
  className,
  children,
}: ContainerProps) {
  return (
    <Component
      className={cn(
        'mx-auto w-full px-[var(--space-gutter)]',
        SIZE_CLASSES[size],
        className,
      )}
    >
      {children}
    </Component>
  )
}
