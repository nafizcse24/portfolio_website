import { motion } from 'framer-motion'
import { Cpu, LayoutGrid } from 'lucide-react'
import { GlassCard, SectionHeading, SectionWrapper } from '@/components'
import { SkillIcon } from '@/components/SkillIcon'
import { SKILLS_CONTENT } from '@/data/skills'
import {
  REVEAL_CONTAINER,
  REVEAL_ITEM,
  SECTION_VIEWPORT,
} from '@/styles/motion'

export function SkillsSection() {
  return (
    <SectionWrapper id="skills" spacing="default">
      <motion.div
        variants={REVEAL_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
      >
        <SectionHeading
          eyebrowIcon={<Cpu className="size-4" />}
          eyebrow={SKILLS_CONTENT.eyebrow}
          eyebrowAccent={SKILLS_CONTENT.eyebrowAccent}
        />

        <ul
          role="list"
          className="mt-8 grid grid-cols-2 gap-3 min-[400px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {SKILLS_CONTENT.items.map((skill) => (
            <motion.li key={skill.id} variants={REVEAL_ITEM} className="h-full">
              <GlassCard
                as="div"
                variant="default"
                interactive
                padding="sm"
                className="group flex h-full items-center gap-3 border-[var(--border-subtle)] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-bg-elevated)_76%,transparent),color-mix(in_oklab,var(--color-bg-card)_72%,transparent))]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-bg-secondary/90 transition-[border-color,box-shadow] duration-[var(--duration-normal)] group-hover:border-[var(--border-hover)] group-hover:shadow-[var(--shadow-glow-sm)]"
                >
                  <SkillIcon id={skill.icon} />
                </span>
                <span className="text-[0.9375rem] font-semibold tracking-tight text-text-primary">
                  {skill.name}
                </span>
              </GlassCard>
            </motion.li>
          ))}

          {/* "More..." placeholder card */}
          <motion.li variants={REVEAL_ITEM} className="h-full">
            <GlassCard
              as="div"
              variant="default"
              interactive
              padding="sm"
              className="group flex h-full items-center gap-3 border-[var(--border-subtle)] bg-[linear-gradient(135deg,color-mix(in_oklab,var(--color-bg-elevated)_76%,transparent),color-mix(in_oklab,var(--color-bg-card)_72%,transparent))]"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-9 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-bg-secondary/60 text-text-secondary transition-[border-color,color,box-shadow] duration-[var(--duration-normal)] group-hover:border-[var(--border-hover)] group-hover:text-accent-primary group-hover:shadow-[var(--shadow-glow-sm)]"
              >
                <LayoutGrid className="size-4" aria-hidden="true" />
              </span>
              <span className="text-[0.9375rem] font-semibold tracking-tight text-text-secondary">
                More...
              </span>
            </GlassCard>
          </motion.li>
        </ul>
      </motion.div>
    </SectionWrapper>
  )
}
