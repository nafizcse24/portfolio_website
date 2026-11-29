import { motion } from 'framer-motion'
import {
  ArrowRight,
  GraduationCap,
  MapPin,
  Sparkles,
  Terminal,
  UserRound,
  type LucideIcon,
} from 'lucide-react'
import { GlassCard, SecondaryButton, SectionHeading, SectionWrapper } from '@/components'
import { PROFILE_CONTENT } from '@/data/profile'
import {
  EASE_STANDARD,
  REVEAL_CONTAINER,
  REVEAL_ITEM,
  SECTION_VIEWPORT,
} from '@/styles/motion'
import type { InfoCardIconId, SectionId } from '@/types/portfolio'

const INFO_CARD_ICONS: Record<InfoCardIconId, LucideIcon> = {
  'graduation-cap': GraduationCap,
  code: Terminal,
  'map-pin': MapPin,
  heart: Sparkles,
}

export interface AboutSectionProps {
  onNavigate?: (id: SectionId) => void
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  return (
    <SectionWrapper id="about" spacing="default" withGlow>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: 0.42, ease: EASE_STANDARD }}
          className="flex flex-col items-start lg:col-span-6"
        >
          <SectionHeading
            eyebrowIcon={<UserRound className="size-4" />}
            eyebrow={PROFILE_CONTENT.eyebrow}
            eyebrowAccent={PROFILE_CONTENT.eyebrowAccent}
            title={
              <>
                {PROFILE_CONTENT.headingPrefix}{' '}
                <span className="text-accent-primary">
                  {PROFILE_CONTENT.headingHighlight}
                </span>{' '}
                {PROFILE_CONTENT.headingSuffix}
              </>
            }
            description={PROFILE_CONTENT.description}
          />

          <SecondaryButton
            href={PROFILE_CONTENT.ctaHref}
            icon={<ArrowRight className="size-4" />}
            onClick={() => onNavigate?.('skills')}
            className="mt-7"
          >
            {PROFILE_CONTENT.ctaLabel}
          </SecondaryButton>
        </motion.div>

        <motion.ul
          role="list"
          variants={REVEAL_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          className="grid grid-cols-1 gap-3.5 min-[420px]:grid-cols-2 lg:col-span-6"
        >
          {PROFILE_CONTENT.infoCards.map((card) => {
            const Icon = INFO_CARD_ICONS[card.icon]
            return (
              <motion.li key={card.id} variants={REVEAL_ITEM} className="h-full">
                <GlassCard
                  as="div"
                  variant="default"
                  interactive
                  padding="md"
                  className="group flex h-full flex-col items-center justify-center gap-2.5 text-center"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--border-default)] bg-bg-secondary/85 text-accent-primary transition-colors duration-[var(--duration-normal)] group-hover:border-[var(--border-hover)] group-hover:text-accent-cyan"
                  >
                    <Icon className="size-5" />
                  </span>
                  <div className="space-y-0.5">
                    <p className="text-[var(--text-button)] font-semibold text-text-primary">
                      {card.title}
                    </p>
                    {card.subtitle ? (
                      <p className="type-small text-text-secondary">
                        ({card.subtitle})
                      </p>
                    ) : null}
                  </div>
                </GlassCard>
              </motion.li>
            )
          })}
        </motion.ul>
      </div>
    </SectionWrapper>
  )
}
