import type { AchievementsSectionContent } from '@/types/portfolio'

/**
 * Centralized achievements data.
 *
 * How to replace a placeholder with a verified achievement:
 * 1. Change `status` from `'placeholder'` to `'published'`.
 * 2. Update `title`, `description`, and optional `date`, `certificateImage`, `certificateAlt`.
 * 3. Choose `icon` from `'trophy' | 'award' | 'sparkles' | 'star' | 'chart'`.
 */
export const ACHIEVEMENTS_CONTENT: AchievementsSectionContent = {
  eyebrow: 'Achievements',
  items: [
    {
      id: 'vc-award-emerging-team',
      title: 'Most Emerging Team',
      description: 'Intra University Programming Contest at Gopalganj Science and Technology University',
      icon: 'trophy',
      status: 'published',
    },
  ],
}
