import { motion } from 'framer-motion'
import { Award, BarChart2, Calendar, Sparkles, Star, Trophy, type LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { GlassCard, SectionHeading, SectionWrapper } from '@/components'
import { ACHIEVEMENTS_CONTENT } from '@/data/achievements'
import {
  REVEAL_CONTAINER,
  REVEAL_ITEM,
  SECTION_VIEWPORT,
} from '@/styles/motion'
import type { AchievementIconId, AchievementItem } from '@/types/portfolio'

const ACHIEVEMENT_ICONS: Record<AchievementIconId, LucideIcon> = {
  trophy: Trophy,
  award: Award,
  sparkles: Sparkles,
  star: Star,
  chart: BarChart2,
}

const ACHIEVEMENT_ICON_COLORS: Record<AchievementIconId, string> = {
  trophy: 'text-yellow-400',
  award: 'text-accent-primary',
  sparkles: 'text-text-secondary',
  star: 'text-accent-primary',
  chart: 'text-accent-cyan',
}

function AchievementCard({ item }: { item: AchievementItem }) {
  const [hasCertError, setHasCertError] = useState(false)
  const Icon = ACHIEVEMENT_ICONS[item.icon]
  const iconColor = ACHIEVEMENT_ICON_COLORS[item.icon]

  if (item.status === 'placeholder') {
    return (
      <GlassCard
        as="div"
        variant="default"
        interactive
        padding="md"
        className="group flex h-full min-h-[6.25rem] flex-col items-center justify-center gap-2 text-center"
      >
        <span
          aria-hidden="true"
          className={`inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-bg-secondary/85 transition-[border-color,color,box-shadow] duration-[var(--duration-normal)] group-hover:border-[var(--border-hover)] group-hover:shadow-[var(--shadow-glow-sm)] ${iconColor}`}
        >
          <Icon className="size-5" />
        </span>
        <div>
          <p className="text-[var(--text-small)] leading-snug font-semibold text-text-primary">
            {item.title}
          </p>
          {item.description ? (
            <p className="text-xs text-text-secondary/80 mt-0.5">{item.description}</p>
          ) : null}
        </div>
      </GlassCard>
    )
  }

  return (
    <GlassCard
      as="article"
      variant="default"
      interactive
      padding="md"
      className="group flex h-full flex-col items-center justify-center gap-2 text-center"
    >
      {item.certificateImage && !hasCertError ? (
        <div className="aspect-[16/10] w-full overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-bg-secondary/80">
          <img
            src={item.certificateImage}
            alt={item.certificateAlt ?? `${item.title} certificate`}
            onError={() => setHasCertError(true)}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
      ) : null}

      <span
        aria-hidden="true"
        className={`inline-flex size-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-bg-secondary/85 transition-[border-color,box-shadow] duration-[var(--duration-normal)] group-hover:border-[var(--border-hover)] group-hover:shadow-[var(--shadow-glow-sm)] ${iconColor}`}
      >
        <Icon className="size-5" />
      </span>
      <div className="space-y-0.5">
        <h3 className="text-[1rem] leading-snug font-semibold text-text-primary">
          {item.title}
        </h3>
        {item.description ? (
          <p className="type-small text-text-secondary">{item.description}</p>
        ) : null}
        {item.date ? (
          <p className="inline-flex items-center gap-1.5 pt-1 text-xs text-text-secondary/85">
            <Calendar className="size-3.5 text-accent-primary" aria-hidden="true" />
            <span>{item.date}</span>
          </p>
        ) : null}
      </div>
    </GlassCard>
  )
}

export function AchievementsSection() {
  return (
    <SectionWrapper id="achievements" spacing="default">
      <motion.div
        variants={REVEAL_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
      >
        <SectionHeading
          eyebrowIcon={<Trophy className="size-4" />}
          eyebrow={ACHIEVEMENTS_CONTENT.eyebrow}
        />

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {ACHIEVEMENTS_CONTENT.items.map((item) => (
            <motion.li key={item.id} variants={REVEAL_ITEM} className="h-full">
              <AchievementCard item={item} />
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </SectionWrapper>
  )
}
