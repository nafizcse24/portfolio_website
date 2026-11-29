import { motion } from 'framer-motion'
import { MessageSquare, Send } from 'lucide-react'
import {
  GlassCard,
  PrimaryButton,
  SecondaryButton,
  SectionHeading,
  SectionWrapper,
} from '@/components'
import { SocialIcon, SocialLinksGroup } from '@/components/SocialIcon'
import {
  CONTACT_CONFIG,
  CONTACT_CONTENT,
  getContactSocialLinks,
  getMailtoHref,
  normalizeWhatsappHref,
} from '@/data/socials'
import { EASE_STANDARD, SECTION_VIEWPORT } from '@/styles/motion'

export function ContactSection() {
  const mailtoHref = getMailtoHref()
  const whatsappHref = normalizeWhatsappHref(CONTACT_CONFIG.whatsapp)
  const socialLinks = getContactSocialLinks()

  return (
    <SectionWrapper id="contact" spacing="default" withGlow>
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={SECTION_VIEWPORT}
        transition={{ duration: 0.42, ease: EASE_STANDARD }}
      >
        <GlassCard
          variant="elevated"
          padding="lg"
          className="relative overflow-hidden border-[var(--border-default)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--color-accent-primary)_18%,transparent)_0%,transparent_70%)] blur-2xl"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <SectionHeading
              eyebrowIcon={<MessageSquare className="size-4" />}
              eyebrow={CONTACT_CONTENT.eyebrow}
              eyebrowAccent={CONTACT_CONTENT.eyebrowAccent}
              title={CONTACT_CONTENT.heading}
              description={CONTACT_CONTENT.description}
              className="max-w-[38rem]"
            />

            <div className="flex flex-col items-start gap-4 lg:shrink-0 lg:items-end">
              <div className="flex flex-wrap items-center gap-3">
                {mailtoHref ? (
                  <PrimaryButton
                    href={mailtoHref}
                    size="lg"
                    icon={<Send className="size-4" />}
                  >
                    {CONTACT_CONTENT.primaryCtaLabel}
                  </PrimaryButton>
                ) : (
                  <PrimaryButton
                    size="lg"
                    icon={<Send className="size-4" />}
                    title="Configure email address in src/data/socials.ts"
                    disabled
                  >
                    {CONTACT_CONTENT.primaryCtaLabel}
                  </PrimaryButton>
                )}

                {whatsappHref ? (
                  <SecondaryButton
                    href={whatsappHref}
                    target="_blank"
                    size="lg"
                    icon={<SocialIcon id="whatsapp" className="size-4 text-emerald-400" />}
                  >
                    WhatsApp
                  </SecondaryButton>
                ) : (
                  <SecondaryButton
                    size="lg"
                    icon={<SocialIcon id="whatsapp" className="size-4 text-emerald-400/80" />}
                    title="Configure WhatsApp in src/data/socials.ts"
                    disabled
                  >
                    WhatsApp
                  </SecondaryButton>
                )}
              </div>

              <SocialLinksGroup links={socialLinks} size="md" className="gap-2.5" />
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </SectionWrapper>
  )
}
