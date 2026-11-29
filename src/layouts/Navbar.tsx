import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Container, cn } from '@/components'
import { SocialLinksGroup } from '@/components/SocialIcon'
import { NAV_ITEMS, SITE_BRAND } from '@/data/site'
import { getNavbarSocialLinks } from '@/data/socials'
import { useScrolled } from '@/hooks/useScrolled'
import type { SectionId } from '@/types/portfolio'

export interface NavbarProps {
  activeSection: SectionId
  onSelectSection: (id: SectionId) => void
}

export function Navbar({ activeSection, onSelectSection }: NavbarProps) {
  const isScrolled = useScrolled(16)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)
  const toggleButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 48rem)')
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsMobileOpen(false)
    }
    mediaQuery.addEventListener('change', handleBreakpointChange)
    return () => mediaQuery.removeEventListener('change', handleBreakpointChange)
  }, [])

  useEffect(() => {
    if (!isMobileOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileOpen(false)
        toggleButtonRef.current?.focus()
      }
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [isMobileOpen])

  const handleLinkClick = (id: SectionId) => {
    onSelectSection(id)
    setIsMobileOpen(false)
  }

  const renderBrandMark = () => {
    const brandText = SITE_BRAND.mark
    const hasPeriod = brandText.endsWith('.')
    const baseText = hasPeriod ? brandText.slice(0, -1) : brandText

    return (
      <a
        href={SITE_BRAND.homeHref}
        onClick={() => handleLinkClick('home')}
        className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] px-1 text-xl font-bold tracking-tight text-text-primary transition-opacity hover:opacity-90"
      >
        <span>{baseText}</span>
        {hasPeriod ? <span className="text-accent-primary">.</span> : null}
      </a>
    )
  }

  const socialLinks = getNavbarSocialLinks()

  return (
    <header
      ref={headerRef}
      className={cn(
        'sticky top-0 z-40 w-full transition-[background-color,border-color,box-shadow,backdrop-filter] duration-[var(--duration-normal)] ease-[var(--ease-standard)]',
        isScrolled || isMobileOpen
          ? 'border-b border-[var(--border-subtle)] bg-bg-primary/82 shadow-[0_8px_28px_-16px_rgba(2,6,16,0.78)] backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <Container className="py-3">
        <div className="flex items-center justify-between gap-4">
          {renderBrandMark()}

          <nav aria-label="Primary" className="flex items-center">
            <ul className="hidden items-center gap-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-pill)] px-1.5 py-1 backdrop-blur-md md:flex lg:gap-1 lg:px-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={() => handleLinkClick(item.id)}
                      className={cn(
                        'type-nav relative inline-flex min-h-9 items-center rounded-full px-2.5 py-1.5 transition-colors duration-[var(--duration-fast)] lg:px-3.5',
                        isActive
                          ? 'text-text-primary'
                          : 'text-text-secondary hover:text-text-primary',
                      )}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <motion.span
                          layoutId="navbar-active-indicator"
                          transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                          aria-hidden="true"
                          className="absolute inset-x-2.5 bottom-0.5 h-0.5 rounded-full bg-accent-primary shadow-[0_0_10px_var(--color-accent-primary)] lg:inset-x-3.5"
                        />
                      ) : null}
                    </a>
                  </li>
                )
              })}
            </ul>

            <button
              ref={toggleButtonRef}
              type="button"
              aria-expanded={isMobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={isMobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setIsMobileOpen((open) => !open)}
              className="btn-base btn-icon-outline min-h-11 min-w-11 p-2.5 md:hidden"
            >
              {isMobileOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </nav>

          {/* Right side: social icons */}
          <div className="hidden md:flex">
            <SocialLinksGroup links={socialLinks} size="sm" />
          </div>
        </div>

        <AnimatePresence>
          {isMobileOpen ? (
            <motion.div
              id="mobile-navigation-panel"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="mt-3 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-bg-secondary/95 p-3 shadow-[var(--shadow-card)] backdrop-blur-md md:hidden"
            >
              <nav aria-label="Mobile">
                <ul className="flex flex-col gap-1">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          aria-current={isActive ? 'location' : undefined}
                          onClick={() => handleLinkClick(item.id)}
                          className={cn(
                            'type-nav flex min-h-11 items-center justify-between rounded-[var(--radius-md)] px-4 py-2 transition-colors',
                            isActive
                              ? 'border border-[var(--border-default)] bg-bg-elevated/80 text-text-primary'
                              : 'text-text-secondary hover:bg-bg-card/60 hover:text-text-primary',
                          )}
                        >
                          <span>{item.label}</span>
                          {isActive ? (
                            <span
                              aria-hidden="true"
                              className="h-2 w-2 rounded-full bg-accent-primary shadow-[0_0_8px_var(--color-accent-primary)]"
                            />
                          ) : null}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] px-2 pt-3">
                <span className="type-small text-text-secondary">Social Profiles</span>
                <SocialLinksGroup links={socialLinks} size="sm" />
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </Container>
    </header>
  )
}
