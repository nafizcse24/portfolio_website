import type { ProfileContent } from '@/types/portfolio'

/**
 * Centralized personal profile data for the About section.
 * Edit copy or info cards here without modifying layout components.
 */
export const PROFILE_CONTENT: ProfileContent = {
  eyebrow: 'About',
  eyebrowAccent: 'Me',
  headingPrefix: 'A Passionate',
  headingHighlight: 'Developer',
  headingSuffix: '& Lifelong Learner.',
  description:
    "I'm Nafiz Iqbal, a Computer Science and Engineering student at Gopalganj Science and Technology University. I love building web applications, solving challenging problems, and exploring new technologies. Always eager to learn, improve and make an impact.",
  ctaLabel: 'Know More About Me',
  ctaHref: '#skills',
  infoCards: [
    {
      id: 'education',
      title: 'Computer Science and Engineering Student',
      subtitle: 'Gopalganj Science and Technology University',
      icon: 'graduation-cap',
    },
    {
      id: 'role',
      title: 'Developer',
      subtitle: 'C++ | Web',
      icon: 'code',
    },
    {
      id: 'location',
      title: 'Bangladesh',
      icon: 'map-pin',
    },
    {
      id: 'mindset',
      title: 'Tech Enthusiast',
      icon: 'heart',
    },
  ],
}
