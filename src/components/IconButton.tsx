import type { ReactNode } from 'react'
import type { ButtonSize } from './buttonConfig'
import { cn } from './cn'
import {
  InteractiveControl,
  type DistributiveOmit,
  type InteractiveControlProps,
} from './InteractiveControl'

export type IconButtonVariant = 'outline' | 'subtle' | 'solid'

export type IconButtonProps = DistributiveOmit<
  InteractiveControlProps,
  'icon' | 'iconPosition' | 'children'
> & {
  'aria-label': string
  size?: ButtonSize
  variant?: IconButtonVariant
  children: ReactNode
}

const ICON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 min-w-9 p-2',
  md: 'min-h-11 min-w-11 p-2.5',
  lg: 'min-h-12 min-w-12 p-3',
}

const ICON_VARIANT_CLASSES: Record<IconButtonVariant, string> = {
  outline: 'btn-icon-outline',
  subtle: 'btn-icon-subtle',
  solid: 'btn-primary',
}

export function IconButton({
  size = 'md',
  variant = 'outline',
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <InteractiveControl
      className={cn(
        'btn-base shrink-0',
        ICON_VARIANT_CLASSES[variant],
        ICON_SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      <span className="inline-flex items-center justify-center" aria-hidden="true">
        {children}
      </span>
    </InteractiveControl>
  )
}
