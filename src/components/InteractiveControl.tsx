import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

type CommonControlProps = {
  className?: string
  disabled?: boolean
  icon?: ReactNode
  iconPosition?: 'left' | 'right'
  children: ReactNode
}

type ButtonControlProps = CommonControlProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'disabled' | 'children'> & {
    href?: undefined
  }

type AnchorControlProps = CommonControlProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className' | 'children'> & {
    href: string
  }

export type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never

export type InteractiveControlProps = ButtonControlProps | AnchorControlProps

export function InteractiveControl(props: InteractiveControlProps) {
  const renderContent = (
    children: ReactNode,
    icon?: ReactNode,
    iconPosition: 'left' | 'right' = 'right',
  ) => (
    <>
      {icon && iconPosition === 'left' ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </>
  )

  if (typeof props.href === 'string') {
    const {
      href,
      target,
      rel,
      disabled = false,
      onClick,
      className,
      icon,
      iconPosition,
      children,
      ...anchorProps
    } = props

    const resolvedRel = target === '_blank' && !rel ? 'noopener noreferrer' : rel

    return (
      <a
        href={href}
        target={target}
        rel={resolvedRel}
        aria-disabled={disabled || undefined}
        onClick={(event) => {
          if (disabled) {
            event.preventDefault()
            return
          }
          onClick?.(event)
        }}
        className={className}
        {...anchorProps}
      >
        {renderContent(children, icon, iconPosition)}
      </a>
    )
  }

  const {
    type = 'button',
    disabled = false,
    className,
    icon,
    iconPosition,
    children,
    ...buttonProps
  } = props

  return (
    <button type={type} disabled={disabled} className={className} {...buttonProps}>
      {renderContent(children, icon, iconPosition)}
    </button>
  )
}
