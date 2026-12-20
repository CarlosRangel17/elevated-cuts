import type { ReactNode } from 'react'

const TONES = ['classic-light', 'classic-dark', 'gameday-light', 'gameday-dark'] as const

interface GradientTextProps {
  children: ReactNode
  className?: string
  /** Use the on-dark gradient pair. The hero panel is black in every scheme. */
  onDark?: boolean
}

export default function GradientText({ children, className = '', onDark = false }: GradientTextProps) {
  return (
    <span className="grad-word" data-surface={onDark ? 'panel' : undefined}>
      {TONES.map((tone, index) => (
        <span
          key={tone}
          className={`text-gradient ${className}`.trim()}
          data-tone={tone}
          aria-hidden={index === 0 ? undefined : true}
        >
          {children}
        </span>
      ))}
    </span>
  )
}
