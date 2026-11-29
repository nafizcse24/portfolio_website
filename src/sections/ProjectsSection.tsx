import { motion } from 'framer-motion'
import { ArrowRight, ExternalLink, FolderKanban, ImagePlus } from 'lucide-react'
import { useState } from 'react'
import { GlassCard, SectionHeading, SectionWrapper } from '@/components'
import { SocialIcon } from '@/components/SocialIcon'
import { PROJECTS_CONTENT } from '@/data/projects'
import {
  REVEAL_CONTAINER,
  REVEAL_ITEM,
  SECTION_VIEWPORT,
} from '@/styles/motion'
import type { ProjectItem } from '@/types/portfolio'

function ProjectCard({ project }: { project: ProjectItem }) {
  const [hasThumbError, setHasThumbError] = useState(false)

  if (project.status === 'placeholder') {
    return (
      <GlassCard
        as="div"
        variant="default"
        interactive
        padding="none"
        className="group flex h-full min-h-[12.5rem] flex-col overflow-hidden"
      >
        <div className="flex flex-1 flex-col items-center justify-center gap-3 bg-[linear-gradient(160deg,color-mix(in_oklab,var(--color-bg-elevated)_68%,transparent),color-mix(in_oklab,var(--color-bg-card)_85%,transparent))] p-6 text-center">
          <span
            aria-hidden="true"
            className="inline-flex size-11 items-center justify-center rounded-[var(--radius-md)] border border-[var(--border-default)] bg-bg-secondary/85 text-text-secondary transition-[border-color,color,box-shadow] duration-[var(--duration-normal)] group-hover:border-[var(--border-hover)] group-hover:text-accent-primary group-hover:shadow-[var(--shadow-glow-sm)]"
          >
            <ImagePlus className="size-5" />
          </span>
          <div className="space-y-0.5">
            <p className="type-small font-medium text-text-secondary">
              Project Screenshot
            </p>
            <p className="text-xs text-text-secondary/85">Coming Soon</p>
          </div>
        </div>
      </GlassCard>
    )
  }

  return (
    <GlassCard
      as="article"
      variant="default"
      interactive
      padding="none"
      className="group flex h-full flex-col overflow-hidden"
    >
      <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-bg-secondary/80">
        {project.thumbnail && !hasThumbError ? (
          <img
            src={project.thumbnail}
            alt={project.thumbnailAlt ?? `${project.title ?? 'Project'} screenshot`}
            onError={() => setHasThumbError(true)}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-[var(--duration-slow)] ease-[var(--ease-standard)] motion-safe:group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-4 text-center">
            <ImagePlus className="size-5 text-text-secondary" aria-hidden="true" />
            <span className="text-xs text-text-secondary">Project Preview</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        {project.title ? (
          <h3 className="type-h3 text-[1.0625rem]">{project.title}</h3>
        ) : null}

        {project.description ? (
          <p className="type-small flex-1 text-text-secondary">{project.description}</p>
        ) : null}

        {project.technologies && project.technologies.length > 0 ? (
          <ul role="list" className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-[var(--border-subtle)] bg-bg-secondary/80 px-2.5 py-0.5 text-xs text-text-secondary"
              >
                {tech}
              </li>
            ))}
          </ul>
        ) : null}

        {project.liveUrl || project.githubUrl ? (
          <footer className="mt-auto flex items-center gap-3 pt-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-[var(--text-small)] font-medium text-accent-primary transition-colors hover:text-accent-cyan"
              >
                <span>Live Demo</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 text-[var(--text-small)] font-medium text-text-secondary transition-colors hover:text-text-primary"
              >
                <SocialIcon id="github" className="size-3.5" />
                <span>Source</span>
              </a>
            ) : null}
          </footer>
        ) : null}
      </div>
    </GlassCard>
  )
}

export function ProjectsSection() {
  const viewAllAction = PROJECTS_CONTENT.viewAllHref ? (
    <a
      href={PROJECTS_CONTENT.viewAllHref}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex min-h-10 items-center gap-1.5 rounded-full px-2 text-[var(--text-small)] font-medium text-accent-primary transition-colors hover:text-accent-cyan"
    >
      <span>{PROJECTS_CONTENT.viewAllLabel}</span>
      <ArrowRight
        className="size-4 transition-transform duration-[var(--duration-fast)] motion-safe:group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </a>
  ) : (
    <span
      aria-disabled="true"
      title="Projects archive URL pending owner input"
      className="inline-flex min-h-10 cursor-default items-center gap-1.5 px-2 text-[var(--text-small)] font-medium text-text-secondary"
    >
      <span>{PROJECTS_CONTENT.viewAllLabel}</span>
      <ArrowRight className="size-4 text-accent-primary/80" aria-hidden="true" />
    </span>
  )

  return (
    <SectionWrapper id="projects" spacing="default">
      <motion.div
        variants={REVEAL_CONTAINER}
        initial="hidden"
        whileInView="visible"
        viewport={SECTION_VIEWPORT}
      >
        <SectionHeading
          eyebrowIcon={<FolderKanban className="size-4" />}
          eyebrow={PROJECTS_CONTENT.eyebrow}
          eyebrowAccent={PROJECTS_CONTENT.eyebrowAccent}
          action={viewAllAction}
        />

        <ul
          role="list"
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PROJECTS_CONTENT.items.map((project) => (
            <motion.li key={project.id} variants={REVEAL_ITEM} className="h-full">
              <ProjectCard project={project} />
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </SectionWrapper>
  )
}
