import type { ProjectsSectionContent } from '@/types/portfolio'

/**
 * Centralized project showcase data.
 *
 * How to replace a placeholder with a real project:
 * 1. Change `status` from `'placeholder'` to `'completed'` (or `'in-progress'`).
 * 2. Supply `title`, `description`, and optional `thumbnail`, `thumbnailAlt`,
 *    `technologies`, `liveUrl`, and `githubUrl`.
 * 3. Optional: set `viewAllHref` to your GitHub repositories or projects archive URL.
 */
export const PROJECTS_CONTENT: ProjectsSectionContent = {
  eyebrow: 'My',
  eyebrowAccent: 'Projects',
  viewAllLabel: 'View All Projects',
  viewAllHref: null,
  items: [
    {
      id: 'project-placeholder-1',
      status: 'placeholder',
    },
    {
      id: 'project-placeholder-2',
      status: 'placeholder',
    },
    {
      id: 'project-placeholder-3',
      status: 'placeholder',
    },
    {
      id: 'project-placeholder-4',
      status: 'placeholder',
    },
  ],
}
