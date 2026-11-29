import portraitImage from '@/assets/images/portrait.png'
import type { HeroContent } from '@/types/portfolio'

/**
 * Hero section copy and portrait configuration.
 * To swap in a real photograph, replace the `portrait.src` import with your local image file.
 */
export const HERO_CONTENT: HeroContent = {
  badge: 'Computer Science and Engineering Student • Developer',
  greetingPrefix: "Hi, I'm",
  highlightedName: 'Nafiz.',
  subtitle: 'I build things for the web and beyond.',
  description:
    'Turning ideas into real solutions — with code, creativity and a curious mind.',
  primaryCta: {
    label: 'Explore My Work',
    href: '#projects',
  },
  secondaryCta: {
    label: "Let's Connect",
    href: '#contact',
  },
  portrait: {
    src: portraitImage,
    alt: 'Portrait of Nafiz Iqbal',
    fallbackLabel: 'Nafiz Iqbal',
  },
  scrollHint: {
    label: 'Scroll to explore',
    targetHref: '#about',
  },
}
