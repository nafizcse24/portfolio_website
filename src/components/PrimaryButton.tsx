import { BUTTON_SIZE_CLASSES, type ButtonSize } from './buttonConfig'
import { cn } from './cn'
import {
  InteractiveControl,
  type InteractiveControlProps,
} from './InteractiveControl'

export type PrimaryButtonProps = InteractiveControlProps & {
  size?: ButtonSize
}

export function PrimaryButton({
  size = 'md',
  className,
  ...props
}: PrimaryButtonProps) {
  return (
    <InteractiveControl
      className={cn('btn-base btn-primary', BUTTON_SIZE_CLASSES[size], className)}
      {...props}
    />
  )
}
