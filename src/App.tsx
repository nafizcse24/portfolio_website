import { MotionConfig } from 'framer-motion'
import { NAV_ITEMS } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import { MainLayout } from '@/layouts/MainLayout'
import { AboutSection } from '@/sections/AboutSection'
import { AchievementsSection } from '@/sections/AchievementsSection'
import { ContactSection } from '@/sections/ContactSection'
import { HeroSection } from '@/sections/HeroSection'
import { ProjectsSection } from '@/sections/ProjectsSection'
import { SkillsSection } from '@/sections/SkillsSection'
import type { SectionId } from '@/types/portfolio'

const SECTION_IDS: readonly SectionId[] = NAV_ITEMS.map((item) => item.id)

function App() {
  const [activeSection, setActiveSection] = useActiveSection(SECTION_IDS, 'home')

  return (
    <MotionConfig reducedMotion="user">
      <MainLayout activeSection={activeSection} onSelectSection={setActiveSection}>
        <HeroSection onNavigate={setActiveSection} />
        <AboutSection onNavigate={setActiveSection} />
        <SkillsSection />
        <ProjectsSection />
        <AchievementsSection />
        <ContactSection />
      </MainLayout>
    </MotionConfig>
  )
}

export default App
