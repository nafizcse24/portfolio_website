import type { ContactConfig, ContactSectionContent, SocialLink } from '@/types/portfolio'

/**
 * Centralized contact & social configuration.
 *
 * Replace empty strings (`''`) with real profile URLs and email address when ready:
 * - `email`: e.g. 'nafiz@example.com' (automatically builds a `mailto:` link)
 * - `github`: e.g. 'https://github.com/username'
 * - `linkedin`: e.g. 'https://www.linkedin.com/in/username'
 * - `whatsapp`: e.g. 'https://wa.me/8801XXXXXXXXX' or phone number '+8801XXXXXXXXX'
 * - `otherSocials`: optional extra links `{ id: 'website', label: 'Website', href: 'https://...' }`
 *
 * Empty values automatically disable the corresponding action so no broken or fake links are exposed.
 */
export const CONTACT_CONFIG: ContactConfig = {
  email: 'nafizkushtia24@gmail.com',
  emailSubject: 'Portfolio Inquiry',
  github: 'https://github.com/nafizcse24',
  linkedin: 'https://www.linkedin.com/in/md-nafiz-iqbal-7021083b0/',
  whatsapp: 'https://wa.me/8801585206460',
  otherSocials: [],
}

export const CONTACT_CONTENT: ContactSectionContent = {
  eyebrow: "Let's",
  eyebrowAccent: 'Talk',
  heading: 'Have a project in mind or just want to say hi?',
  description: "Feel free to reach out. I'd love to connect!",
  primaryCtaLabel: 'Contact Me',
}

export function normalizeExternalHref(rawUrl: string): string | null {
  const trimmed = rawUrl.trim()
  if (!trimmed) return null
  return /^https?:\/\//i.test(trimmed) ? trimmed : null
}

export function normalizeWhatsappHref(rawValue: string): string | null {
  const trimmed = rawValue.trim()
  if (!trimmed) return null
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  const digits = trimmed.replace(/[^\d]/g, '')
  return digits.length >= 7 ? `https://wa.me/${digits}` : null
}

export function buildMailtoHref(rawEmail: string, subject?: string): string | null {
  const trimmed = rawEmail.trim()
  if (!trimmed || !trimmed.includes('@')) return null
  if (!subject?.trim()) return `mailto:${trimmed}`
  return `mailto:${trimmed}?subject=${encodeURIComponent(subject.trim())}`
}

export function getMailtoHref(): string | null {
  return buildMailtoHref(CONTACT_CONFIG.email, CONTACT_CONFIG.emailSubject)
}

export function getNavbarSocialLinks(): readonly SocialLink[] {
  return [
    {
      id: 'github',
      label: 'GitHub',
      href: normalizeExternalHref(CONTACT_CONFIG.github),
      isExternal: true,
      placeholderAriaLabel: 'GitHub profile (link not configured yet)',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: normalizeExternalHref(CONTACT_CONFIG.linkedin),
      isExternal: true,
      placeholderAriaLabel: 'LinkedIn profile (link not configured yet)',
    },
  ]
}

export function getContactSocialLinks(): readonly SocialLink[] {
  const baseLinks: SocialLink[] = [
    ...getNavbarSocialLinks(),
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      href: normalizeWhatsappHref(CONTACT_CONFIG.whatsapp),
      isExternal: true,
      placeholderAriaLabel: 'WhatsApp (contact not configured yet)',
    },
    {
      id: 'email',
      label: 'Email',
      href: getMailtoHref(),
      isExternal: false,
      placeholderAriaLabel: 'Email address (not configured yet)',
    },
  ]

  const extraLinks: SocialLink[] = CONTACT_CONFIG.otherSocials
    .map((item) => ({
      id: item.id,
      label: item.label,
      href: normalizeExternalHref(item.href),
      isExternal: true,
      placeholderAriaLabel: `${item.label} (link not configured yet)`,
    }))
    .filter((item) => item.href !== null)

  return [...baseLinks, ...extraLinks]
}
