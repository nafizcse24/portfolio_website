import type { ReactNode } from 'react'
import { Container, type ContainerSize } from './Container'
import { cn } from './cn'

export type SectionSpacing = 'none' | 'sm' | 'default' | 'lg'
export type SectionSurface = 'transparent' | 'primary' | 'secondary'

export interface SectionWrapperProps {
  id?: string
  spacing?: SectionSpacing
  surface?: SectionSurface
  withGlow?: boolean
  containerSize?: ContainerSize
  className?: string
  containerClassName?: string
  children: ReactNode
}

const SPACING_CLASSES: Record<SectionSpacing, string> = {
  none: '',
  sm: 'py-[var(--space-section-sm)]',
  default: 'py-[var(--space-section-md)]',
  lg: 'py-[var(--space-section-lg)]',
}

const SURFACE_CLASSES: Record<SectionSurface, string> = {
  transparent: '',
  primary: 'bg-bg-primary',
  secondary: 'bg-bg-secondary/55',
}

export function SectionWrapper({
  id,
  spacing = 'default',
  surface = 'transparent',
  withGlow = false,
  containerSize = 'default',
  className,
  containerClassName,
  children,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative overflow-x-clip',
        SPACING_CLASSES[spacing],
        SURFACE_CLASSES[surface],
        className,
      )}
    >
      {withGlow && (
        <div
          aria-hidden="true"
          className="ambient-glow pointer-events-none absolute inset-x-0 top-1/2 mx-auto h-96 w-full max-w-[54rem] -translate-y-1/2 rounded-full opacity-80 blur-3xl"
        />
      )}
      <Container size={containerSize} className={cn('relative', containerClassName)}>
        {children}
      </Container>
    </section>
  )
}
