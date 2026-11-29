import { BUTTON_SIZE_CLASSES, type ButtonSize } from './buttonConfig'
import { cn } from './cn'
import {
  InteractiveControl,
  type InteractiveControlProps,
} from './InteractiveControl'

export type SecondaryButtonProps = InteractiveControlProps & {
  size?: ButtonSize
}

export function SecondaryButton({
  size = 'md',
  className,
  ...props
}: SecondaryButtonProps) {
  return (
    <InteractiveControl
      className={cn('btn-base btn-secondary', BUTTON_SIZE_CLASSES[size], className)}
      {...props}
    />
  )
}
