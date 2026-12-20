import type { ReactNode } from 'react'

interface SectionHeadingProps {
  eyebrow: string
  children: ReactNode
}

export default function SectionHeading({ eyebrow, children }: SectionHeadingProps) {
  return (
    <div className="mb-6 sm:mb-8">
      <p className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">{eyebrow}</p>
      <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-ink sm:text-5xl">
        {children}
      </h2>
    </div>
  )
}
