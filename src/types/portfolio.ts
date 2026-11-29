export type SectionId =
  | 'home'
  | 'about'
  | 'projects'
  | 'skills'
  | 'achievements'
  | 'contact'

export interface NavItem {
  id: SectionId
  label: string
  href: `#${SectionId}`
}

export type SocialId = 'github' | 'linkedin' | 'email' | 'website' | 'whatsapp'

export interface SocialLink {
  id: SocialId
  label: string
  href: string | null
  isExternal: boolean
  placeholderAriaLabel: string
}

export interface ContactConfig {
  email: string
  emailSubject: string
  github: string
  linkedin: string
  whatsapp: string
  otherSocials: ReadonlyArray<{
    id: Exclude<SocialId, 'github' | 'linkedin' | 'email' | 'whatsapp'>
    label: string
    href: string
  }>
}

export interface ContactSectionContent {
  eyebrow: string
  eyebrowAccent: string
  heading: string
  description: string
  primaryCtaLabel: string
}

export interface FooterContent {
  copyright: string
  tagline: string
}

export interface HeroAction {
  label: string
  href: `#${SectionId}`
}

export interface HeroContent {
  badge: string
  greetingPrefix: string
  highlightedName: string
  subtitle: string
  description: string
  primaryCta: HeroAction
  secondaryCta: HeroAction
  portrait: {
    src: string
    alt: string
    fallbackLabel: string
  }
  scrollHint: {
    label: string
    targetHref: `#${SectionId}`
  }
}

export type InfoCardIconId = 'graduation-cap' | 'code' | 'map-pin' | 'heart'

export interface ProfileInfoCard {
  id: string
  title: string
  subtitle?: string
  icon: InfoCardIconId
}

export interface ProfileContent {
  eyebrow: string
  eyebrowAccent: string
  headingPrefix: string
  headingHighlight: string
  headingSuffix: string
  description: string
  ctaLabel: string
  ctaHref: `#${SectionId}`
  infoCards: readonly ProfileInfoCard[]
}

export type SkillIconId =
  | 'cpp'
  | 'java'
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'nodejs'
  | 'mongodb'
  | 'supabase'
  | 'python'
  | 'linux'
  | 'git'
  | 'code'

export interface SkillItem {
  id: string
  name: string
  icon: SkillIconId
}

export interface SkillsSectionContent {
  eyebrow: string
  eyebrowAccent: string
  items: readonly SkillItem[]
}

export type ProjectStatus = 'placeholder' | 'in-progress' | 'completed'

export interface ProjectItem {
  id: string
  title?: string
  description?: string
  thumbnail?: string
  thumbnailAlt?: string
  technologies?: readonly string[]
  liveUrl?: string
  githubUrl?: string
  status: ProjectStatus
}

export interface ProjectsSectionContent {
  eyebrow: string
  eyebrowAccent: string
  viewAllLabel: string
  viewAllHref: string | null
  items: readonly ProjectItem[]
}

export type AchievementIconId = 'trophy' | 'award' | 'sparkles' | 'star' | 'chart'
export type AchievementStatus = 'placeholder' | 'published'

export interface AchievementItem {
  id: string
  title: string
  description?: string
  date?: string
  certificateImage?: string
  certificateAlt?: string
  icon: AchievementIconId
  status: AchievementStatus
}

export interface AchievementsSectionContent {
  eyebrow: string
  items: readonly AchievementItem[]
}
