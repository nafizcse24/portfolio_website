import academicDeadlineTrackerImg from '@/assets/images/portfolio-illustration.png'
import shikorLogoImg from '@/assets/images/shikor-logo.svg'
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
      id: 'academic-deadline-tracker',
      title: 'Academic Deadline Tracker',
      description:
        'A full-stack MERN academic management platform with strict role-based access control (Student, Admin, Super Admin) and an AI Academic Assistant. Admins manage official courses, tasks, and AI-extracted assignment drafts, while students track personal progress, filter urgent deadlines, view analytics, and generate dynamic study breakdowns.',
      thumbnail: academicDeadlineTrackerImg,
      thumbnailAlt: 'Academic Deadline Tracker Student Dashboard screenshot',
      technologies: [
        'React',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'JWT',
        'Gemini AI',
        'Vercel',
      ],
      liveUrl: 'https://academic-deadline-tracker-hks1.vercel.app/',
      status: 'completed',
    },
    {
      id: 'shikor',
      title: 'Shikor — Discover Local Treasures',
      description:
        'A full-stack bilingual e-commerce platform empowering Bangladeshi rural producers to bring authentic regional products to customers nationwide.',
      thumbnail: shikorLogoImg,
      thumbnailAlt: 'Shikor — Discover Local Treasures brand logo',
      technologies: [
        'Next.js 16',
        'TypeScript',
        'Supabase',
        'PostgreSQL',
        'Full-Stack Development',
        'E-Commerce',
        'Admin Dashboard',
      ],
      status: 'completed',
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
