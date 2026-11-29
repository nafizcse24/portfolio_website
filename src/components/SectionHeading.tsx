import type { ReactNode } from 'react'
import { cn } from './cn'

export interface SectionHeadingProps {
  eyebrow?: string
  eyebrowAccent?: string
  eyebrowIcon?: ReactNode
  title?: ReactNode
  as?: 'h1' | 'h2' | 'h3'
  description?: string
  align?: 'left' | 'center'
  action?: ReactNode
  className?: string
}

export function SectionHeading({
  eyebrow,
  eyebrowAccent,
  eyebrowIcon,
  title,
  as: HeadingTag = 'h2',
  description,
  align = 'left',
  action,
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center'
  const hasEyebrow = Boolean(eyebrow || eyebrowAccent || eyebrowIcon)

  const eyebrowLabel = (
    <span className="inline-flex items-center gap-2.5 text-[var(--text-small)] font-semibold tracking-tight text-text-primary">
      {eyebrowIcon ? (
        <span className="inline-flex shrink-0 items-center text-accent-primary" aria-hidden="true">
          {eyebrowIcon}
        </span>
      ) : (
        <span
          aria-hidden="true"
          className="h-0.5 w-5 shrink-0 rounded-full bg-accent-primary"
        />
      )}
      <span>
        {eyebrow}
        {eyebrow && eyebrowAccent ? ' ' : null}
        {eyebrowAccent ? (
          <span className="text-accent-primary">{eyebrowAccent}</span>
        ) : null}
      </span>
    </span>
  )

  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        isCentered ? 'items-center text-center' : 'items-start text-start',
        className,
      )}
    >
      <div
        className={cn(
          'flex w-full flex-wrap items-center gap-4',
          isCentered ? 'justify-center' : 'justify-between',
        )}
      >
        {hasEyebrow &&
          (title ? (
            <p className="m-0">{eyebrowLabel}</p>
          ) : (
            <HeadingTag className="m-0">{eyebrowLabel}</HeadingTag>
          ))}
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      {title ? (
        <HeadingTag className={cn(HeadingTag === 'h1' ? 'type-h1' : HeadingTag === 'h3' ? 'type-h3' : 'type-h2')}>
          {title}
        </HeadingTag>
      ) : null}

      {description ? (
        <p className={cn('type-body max-w-[60ch]', isCentered && 'mx-auto')}>
          {description}
        </p>
      ) : null}
    </div>
  )
}
