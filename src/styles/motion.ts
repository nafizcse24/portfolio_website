import type { Variants } from 'framer-motion'

export const EASE_STANDARD = [0.22, 1, 0.36, 1] as const

export const SECTION_VIEWPORT = {
  once: true,
  amount: 0.16,
} as const

export const HERO_STAGGER_CONTAINER: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
}

export const HERO_STAGGER_ITEM: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.42,
      ease: EASE_STANDARD,
    },
  },
}

export const REVEAL_CONTAINER: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: EASE_STANDARD,
      staggerChildren: 0.06,
    },
  },
}

export const REVEAL_ITEM: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.38,
      ease: EASE_STANDARD,
    },
  },
}
