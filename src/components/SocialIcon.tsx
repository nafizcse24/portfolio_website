import { Globe, Mail } from 'lucide-react'
import { IconButton } from './IconButton'
import type { ButtonSize } from './buttonConfig'
import { cn } from './cn'
import type { SocialId, SocialLink } from '@/types/portfolio'

export interface SocialIconProps {
  id: SocialId
  className?: string
}

export function SocialIcon({ id, className = 'size-4' }: SocialIconProps) {
  if (id === 'email') {
    return <Mail aria-hidden="true" className={className} />
  }

  if (id === 'website') {
    return <Globe aria-hidden="true" className={className} />
  }

  if (id === 'whatsapp') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2Zm5.813 14.125c-.25.703-1.438 1.344-1.969 1.422-.5.078-1.141.109-1.844-.109-.438-.141-.984-.328-1.688-.641-2.953-1.281-4.875-4.266-5.016-4.453-.141-.188-1.203-1.609-1.203-3.063 0-1.453.766-2.172 1.031-2.469.266-.297.578-.375.766-.375.203 0 .391 0 .563.016.188 0 .438-.078.672.5.25.609.844 2.063.922 2.219.078.156.125.344.016.547-.094.203-.156.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438Z" />
      </svg>
    )
  }

  if (id === 'github') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  )
}

export interface SocialLinksGroupProps {
  links: readonly SocialLink[]
  size?: ButtonSize
  className?: string
}

export function SocialLinksGroup({
  links,
  size = 'md',
  className,
}: SocialLinksGroupProps) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      {links.map((link) =>
        link.href ? (
          <IconButton
            key={link.id}
            size={size}
            variant="outline"
            href={link.href}
            target={link.isExternal ? '_blank' : undefined}
            aria-label={link.label}
          >
            <SocialIcon id={link.id} className="size-4" />
          </IconButton>
        ) : (
          <IconButton
            key={link.id}
            size={size}
            variant="outline"
            aria-label={link.placeholderAriaLabel}
            title="Configure contact link in src/data/socials.ts"
            disabled
          >
            <SocialIcon id={link.id} className="size-4" />
          </IconButton>
        ),
      )}
    </div>
  )
}
