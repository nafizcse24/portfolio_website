import { Container } from '@/components'
import { FOOTER_CONTENT } from '@/data/site'

export function Footer() {
  const taglineParts = FOOTER_CONTENT.tagline.split('•').map((part) => part.trim())

  return (
    <footer className="relative overflow-x-clip bg-bg-primary">
      <div
        aria-hidden="true"
        className="h-px w-full bg-[linear-gradient(90deg,transparent_0%,color-mix(in_oklab,var(--color-accent-primary)_45%,transparent)_50%,transparent_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[radial-gradient(ellipse_60%_100%_at_50%_100%,color-mix(in_oklab,var(--color-accent-electric)_14%,transparent)_0%,transparent_75%)]"
      />

      <Container className="relative py-7">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-start">
          <p className="type-small text-text-secondary">
            {FOOTER_CONTENT.copyright}
          </p>

          <p className="type-small flex items-center gap-2 font-medium text-text-secondary">
            {taglineParts.map((word, index) => (
              <span key={word} className="inline-flex items-center gap-2">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-accent-primary">
                    •
                  </span>
                ) : null}
                <span>{word}</span>
              </span>
            ))}
          </p>
        </div>
      </Container>
    </footer>
  )
}
