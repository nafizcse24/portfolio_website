import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Mail, User } from 'lucide-react'
import { useState } from 'react'
import { PrimaryButton, SecondaryButton, SectionWrapper } from '@/components'
import { HERO_CONTENT } from '@/data/hero'
import {
  EASE_STANDARD,
  HERO_STAGGER_CONTAINER,
  HERO_STAGGER_ITEM,
} from '@/styles/motion'
import type { SectionId } from '@/types/portfolio'

export interface HeroSectionProps {
  onNavigate?: (id: SectionId) => void
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [hasImageError, setHasImageError] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  return (
    <SectionWrapper
      id="home"
      spacing="none"
      className="pt-8 pb-10 sm:pt-12 sm:pb-12 lg:pt-16 lg:pb-14"
    >
      {/* Subtle hero atmospheric lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[28rem] w-[58rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--color-accent-electric)_16%,transparent)_0%,transparent_70%)] blur-3xl"
      />

      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Staggered Intro Copy & CTAs */}
        <motion.div
          variants={HERO_STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start lg:col-span-7"
        >
          <motion.div
            variants={HERO_STAGGER_ITEM}
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border-default)] bg-bg-card/75 px-3.5 py-1.5 text-[var(--text-small)] font-medium text-text-secondary backdrop-blur-sm"
          >
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-accent-primary shadow-[0_0_10px_var(--color-accent-primary)]"
            />
            <span>{HERO_CONTENT.badge}</span>
          </motion.div>

          <motion.h1 variants={HERO_STAGGER_ITEM} className="type-display mt-6">
            {HERO_CONTENT.greetingPrefix}{' '}
            <span className="bg-[linear-gradient(90deg,var(--color-accent-cyan)_0%,var(--color-accent-primary)_48%,var(--color-accent-electric)_100%)] bg-clip-text text-transparent forced-colors:bg-none forced-colors:text-[CanvasText]">
              {HERO_CONTENT.highlightedName}
            </span>
          </motion.h1>

          <motion.p
            variants={HERO_STAGGER_ITEM}
            className="mt-4 text-xl font-semibold tracking-tight text-text-primary sm:text-2xl"
          >
            {HERO_CONTENT.subtitle}
          </motion.p>

          <motion.p
            variants={HERO_STAGGER_ITEM}
            className="type-body mt-3 max-w-[46ch] text-text-secondary"
          >
            {HERO_CONTENT.description}
          </motion.p>

          <motion.div
            variants={HERO_STAGGER_ITEM}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <PrimaryButton
              href={HERO_CONTENT.primaryCta.href}
              size="lg"
              icon={<ArrowRight className="size-4" />}
              onClick={() => onNavigate?.('projects')}
            >
              {HERO_CONTENT.primaryCta.label}
            </PrimaryButton>

            <SecondaryButton
              href={HERO_CONTENT.secondaryCta.href}
              size="lg"
              icon={<Mail className="size-4" />}
              onClick={() => onNavigate?.('contact')}
            >
              {HERO_CONTENT.secondaryCta.label}
            </SecondaryButton>
          </motion.div>
        </motion.div>

        {/* Right Column: Cinematic Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.52, delay: 0.08, ease: EASE_STANDARD }}
          className="relative mx-auto w-full max-w-[18.5rem] sm:max-w-[22.5rem] lg:col-span-5 lg:max-w-[26rem]"
        >
          {/* Circular electric blue ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--color-accent-primary)_26%,transparent)_0%,color-mix(in_oklab,var(--color-accent-electric)_14%,transparent)_42%,transparent_72%)] blur-2xl"
          />

          {/* Subtle orbital lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 440 500"
            fill="none"
            className="pointer-events-none absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)]"
          >
            <ellipse
              cx="220"
              cy="250"
              rx="196"
              ry="142"
              transform="rotate(-22 220 250)"
              stroke="url(#hero-orbit-a)"
              strokeWidth="1.25"
            />
            <ellipse
              cx="220"
              cy="250"
              rx="178"
              ry="208"
              transform="rotate(14 220 250)"
              stroke="url(#hero-orbit-b)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <defs>
              <linearGradient
                id="hero-orbit-a"
                x1="24"
                y1="140"
                x2="416"
                y2="360"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#42D5FF" stopOpacity="0.48" />
                <stop offset="50%" stopColor="#20A4FF" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#1677FF" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient
                id="hero-orbit-b"
                x1="40"
                y1="60"
                x2="400"
                y2="440"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#20A4FF" stopOpacity="0.08" />
                <stop offset="60%" stopColor="#42D5FF" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#1677FF" stopOpacity="0.08" />
              </linearGradient>
            </defs>
          </svg>

          {/* Gentle vertical float on replaceable portrait container */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 6, repeat: Infinity, ease: 'easeInOut' }
            }
            className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] border border-[var(--border-subtle)] bg-bg-secondary/75 shadow-[var(--shadow-card)]"
          >
            {!hasImageError ? (
              <img
                src={HERO_CONTENT.portrait.src}
                alt={HERO_CONTENT.portrait.alt}
                onError={() => setHasImageError(true)}
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div
                role="img"
                aria-label={HERO_CONTENT.portrait.alt}
                className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_40%,var(--color-bg-elevated)_0%,var(--color-bg-primary)_85%)] p-6 text-center"
              >
                <span className="inline-flex size-16 items-center justify-center rounded-full border border-[var(--border-default)] bg-bg-card/80 text-accent-primary">
                  <User className="size-8" aria-hidden="true" />
                </span>
                <p className="type-small font-medium text-text-secondary">
                  {HERO_CONTENT.portrait.fallbackLabel}
                </p>
              </div>
            )}

            {/* Dark cinematic vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,transparent_48%,color-mix(in_oklab,var(--color-bg-primary)_84%,transparent)_100%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg-primary via-bg-primary/35 to-transparent"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="mt-10 flex justify-center sm:mt-12">
        <a
          href={HERO_CONTENT.scrollHint.targetHref}
          onClick={() => onNavigate?.('about')}
          className="group inline-flex min-h-11 items-center gap-2.5 rounded-full px-3.5 py-1.5 text-[var(--text-small)] text-text-muted transition-colors hover:text-text-secondary"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-4 items-start justify-center rounded-full border border-[var(--border-default)] p-1 transition-colors group-hover:border-accent-primary/60"
          >
            <motion.span
              animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
              transition={
                prefersReducedMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="h-1.5 w-1 rounded-full bg-accent-primary"
            />
          </span>
          <span>{HERO_CONTENT.scrollHint.label}</span>
        </a>
      </div>
    </SectionWrapper>
  )
}
