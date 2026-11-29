import type { SkillsSectionContent } from '@/types/portfolio'

/**
 * Centralized skills list for the Skills section.
 * Add, edit, or remove entries here; cards render dynamically from this array.
 */
export const SKILLS_CONTENT: SkillsSectionContent = {
  eyebrow: 'My',
  eyebrowAccent: 'Skills',
  items: [
    { id: 'cpp', name: 'C++', icon: 'cpp' },
    { id: 'java', name: 'Java', icon: 'java' },
    { id: 'javascript', name: 'JavaScript', icon: 'javascript' },
    { id: 'typescript', name: 'TypeScript', icon: 'typescript' },
    { id: 'react', name: 'React', icon: 'react' },
    { id: 'nodejs', name: 'Node.js', icon: 'nodejs' },
    { id: 'mongodb', name: 'MongoDB', icon: 'mongodb' },
    { id: 'supabase', name: 'Supabase', icon: 'supabase' },
    { id: 'python', name: 'Python', icon: 'python' },
    { id: 'linux', name: 'Linux', icon: 'linux' },
    { id: 'git-github', name: 'Git & GitHub', icon: 'git' },
  ],
}
