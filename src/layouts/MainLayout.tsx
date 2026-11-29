import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Navbar } from './Navbar'
import type { SectionId } from '@/types/portfolio'

export interface MainLayoutProps {
  activeSection: SectionId
  onSelectSection: (id: SectionId) => void
  children: ReactNode
}

export function MainLayout({
  activeSection,
  onSelectSection,
  children,
}: MainLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg-primary text-text-primary">
      <a
        href="#main-content"
        className="visually-hidden focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-50 focus-visible:rounded-full focus-visible:bg-bg-elevated focus-visible:px-4 focus-visible:py-2 focus-visible:text-text-primary"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onSelectSection={onSelectSection} />

      <main id="main-content" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <Footer />
    </div>
  )
}
