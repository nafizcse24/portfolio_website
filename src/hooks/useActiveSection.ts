import { useEffect, useState } from 'react'
import type { SectionId } from '@/types/portfolio'

export function useActiveSection(
  sectionIds: readonly SectionId[],
  initialId: SectionId = 'home',
): [SectionId, (id: SectionId) => void] {
  const [activeId, setActiveId] = useState<SectionId>(initialId)

  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)

    if (elements.length === 0) return

    const visibleRatios = new Map<SectionId, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as SectionId
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio)
          } else {
            visibleRatios.delete(id)
          }
        }

        let topId: SectionId | null = null
        let topRatio = 0
        for (const [id, ratio] of visibleRatios.entries()) {
          if (ratio > topRatio) {
            topRatio = ratio
            topId = id
          }
        }

        if (topId) {
          setActiveId((prev) => (prev === topId ? prev : topId))
        }
      },
      {
        rootMargin: '-22% 0px -52% 0px',
        threshold: [0.05, 0.2, 0.4, 0.65],
      },
    )

    for (const element of elements) {
      observer.observe(element)
    }

    const handleScrollBounds = () => {
      if (window.scrollY < 48 && sectionIds[0]) {
        const firstId = sectionIds[0]
        setActiveId((prev) => (prev === firstId ? prev : firstId))
        return
      }
      const reachedBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      if (reachedBottom) {
        const lastId = sectionIds[sectionIds.length - 1]
        if (lastId) setActiveId((prev) => (prev === lastId ? prev : lastId))
      }
    }

    window.addEventListener('scroll', handleScrollBounds, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScrollBounds)
    }
  }, [sectionIds])

  return [activeId, setActiveId]
}
