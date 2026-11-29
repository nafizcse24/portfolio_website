import type { FooterContent, NavItem } from '@/types/portfolio'

export const SITE_BRAND = {
  mark: 'Nafiz.',
  homeHref: '#home' as const,
  ownerName: 'Nafiz Iqbal',
}

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

export const FOOTER_CONTENT: FooterContent = {
  copyright: '© 2025 Nafiz Iqbal. All rights reserved.',
  tagline: 'Code • Learn • Grow',
}
