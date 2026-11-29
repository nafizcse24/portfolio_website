export type ButtonSize = 'sm' | 'md' | 'lg'

export const BUTTON_SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-4 py-1.5 text-[var(--text-small)]',
  md: 'min-h-11 px-6 py-2.5 type-button',
  lg: 'min-h-12 px-7 py-3 type-button',
}
