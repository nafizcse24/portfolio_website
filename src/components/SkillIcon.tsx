import { Code2 } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SkillIconId } from '@/types/portfolio'

export interface SkillIconProps {
  id: SkillIconId
  className?: string
}

const ICON_BADGE_MAP: Record<Exclude<SkillIconId, 'code'>, ReactNode> = {
  cpp: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z"
        fill="#1677FF"
        fillOpacity="0.22"
        stroke="#42D5FF"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 9.2a3.2 3.2 0 1 0 0 5.6M13.5 12h3M15 10.5v3M17.5 12h2M18.5 11v2"
        stroke="#F5F7FC"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  java: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M6 13.5h9.5v2a4.5 4.5 0 0 1-9.5 0v-2Z"
        fill="#FF9F43"
        fillOpacity="0.24"
        stroke="#FF9F43"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 14h1.5a2 2 0 0 1 0 4h-1.5M5 20.5h11.5M9 5.5c-.8 1.2.8 2.2 0 3.5M12.5 4.5c-.8 1.3.8 2.4 0 4"
        stroke="#42D5FF"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
  javascript: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="3.5"
        fill="#F7DF1E"
        fillOpacity="0.2"
        stroke="#F7DF1E"
        strokeWidth="1.5"
      />
      <path
        d="M10 10.5v4.3a1.7 1.7 0 0 1-3.1 1M16.8 11a1.8 1.8 0 0 0-3 .2c-.4.9.2 1.7 1.5 2.1 1.4.4 1.9 1.1 1.5 2.1a1.9 1.9 0 0 1-3.3.3"
        stroke="#F7DF1E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
  typescript: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        rx="3.5"
        fill="#3178C6"
        fillOpacity="0.24"
        stroke="#42A5F5"
        strokeWidth="1.5"
      />
      <path
        d="M7 10.5h4.2M9.1 10.5v6.5M17 11.2a1.9 1.9 0 0 0-3 .3c-.4.9.2 1.6 1.5 2 1.4.4 1.9 1.1 1.5 2a2 2 0 0 1-3.3.3"
        stroke="#64B5F6"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
  react: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <circle cx="12" cy="12" r="2" fill="#42D5FF" />
      <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#42D5FF" strokeWidth="1.4" />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.6"
        transform="rotate(60 12 12)"
        stroke="#20A4FF"
        strokeWidth="1.4"
      />
      <ellipse
        cx="12"
        cy="12"
        rx="9"
        ry="3.6"
        transform="rotate(120 12 12)"
        stroke="#20A4FF"
        strokeWidth="1.4"
      />
    </svg>
  ),
  nodejs: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M12 2.75 19.8 7.25v9.5L12 21.25l-7.8-4.5v-9.5L12 2.75Z"
        fill="#53B848"
        fillOpacity="0.18"
        stroke="#68D360"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 14.5v-5l5 5v-5"
        stroke="#8EE87F"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  mongodb: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M12 3c3.4 3.7 4.8 7.2 4.8 10.2 0 3.1-1.9 5.5-4.8 6.8-2.9-1.3-4.8-3.7-4.8-6.8C7.2 10.2 8.6 6.7 12 3Z"
        fill="#47A248"
        fillOpacity="0.24"
        stroke="#5FD461"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 8v13" stroke="#94F295" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  ),
  supabase: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M13.3 3.2 5.4 13a.9.9 0 0 0 .7 1.5h5.2l-.6 6.3 7.9-9.8a.9.9 0 0 0-.7-1.5h-5.2l.6-6.3Z"
        fill="#3ECF8E"
        fillOpacity="0.24"
        stroke="#3ECF8E"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  ),
  python: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <path
        d="M12 3.5c-3 0-3.2 1.3-3.2 2.8V8.5h4.7v1H7.2C5.2 9.5 4 10.9 4 13s1.2 3.5 3.2 3.5h1.6v-2.2c0-1.5 1.2-2.6 2.8-2.6h3.6c1.4 0 2.3-.9 2.3-2.3V6.3c0-1.5-1.1-2.8-5.5-2.8Z"
        fill="#20A4FF"
        fillOpacity="0.25"
        stroke="#42D5FF"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M12 20.5c3 0 3.2-1.3 3.2-2.8v-2.2h-4.7v-1h6.3c2 0 3.2-1.4 3.2-3.5s-1.2-3.5-3.2-3.5h-1.6v2.2c0 1.5-1.2 2.6-2.8 2.6H8.8c-1.4 0-2.3.9-2.3 2.3v3.1c0 1.5 1.1 2.8 5.5 2.8Z"
        fill="#F7DF1E"
        fillOpacity="0.16"
        stroke="#F7DF1E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="10.2" cy="6.2" r="0.8" fill="#F5F7FC" />
      <circle cx="13.8" cy="17.8" r="0.8" fill="#F5F7FC" />
    </svg>
  ),
  linux: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="15"
        rx="3"
        fill="#20A4FF"
        fillOpacity="0.16"
        stroke="#42D5FF"
        strokeWidth="1.5"
      />
      <path
        d="m8 10 3 2.5L8 15M12.5 15H16"
        stroke="#F5F7FC"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  git: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="size-5">
      <circle cx="7" cy="6.5" r="2" stroke="#42D5FF" strokeWidth="1.5" />
      <circle cx="7" cy="17.5" r="2" stroke="#42D5FF" strokeWidth="1.5" />
      <circle cx="17" cy="8.5" r="2" stroke="#F06B42" strokeWidth="1.5" />
      <path
        d="M7 8.5v7M7 14.5c0-2.5 2-4 5-4h3"
        stroke="#F5F7FC"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  ),
}

export function SkillIcon({ id, className }: SkillIconProps) {
  if (id === 'code') {
    return <Code2 className={className ?? 'size-5 text-accent-primary'} aria-hidden="true" />
  }
  return <>{ICON_BADGE_MAP[id]}</>
}
