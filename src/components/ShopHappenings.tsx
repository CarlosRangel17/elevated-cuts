import { useEffect, useRef, useState } from 'react'
import { shopHappenings, shopInfo } from '../config/shopConfig'
import GradientText from './GradientText'
import { IconArrowUpRight, IconClock, IconDoor, IconFacebook, IconUser } from './icons'
import SectionHeading from './SectionHeading'
import { BTN_PRIMARY, CONTAINER } from './ui'

const ICONS = {
  'gameday-hours': IconClock,
  'walk-in-specials': IconDoor,
  'stylist-spotlights': IconUser,
} as const

type EmbedStatus = 'idle' | 'pending' | 'ready' | 'blocked'

export default function ShopHappenings() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [status, setStatus] = useState<EmbedStatus>('idle')

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) setVisible(true)
      },
      { rootMargin: '240px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!visible) return
    setStatus(current => (current === 'idle' ? 'pending' : current))
    const timeout = window.setTimeout(() => {
      setStatus(current => (current === 'pending' ? 'blocked' : current))
    }, 4000)
    return () => window.clearTimeout(timeout)
  }, [visible])

  const showEmbed = visible && status !== 'blocked' && status !== 'idle'
  const showCards = !showEmbed

  return (
    <section id="happenings" ref={sectionRef} className="py-12 sm:py-16">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="From the Shop">
          Shop <GradientText>Happenings</GradientText>
        </SectionHeading>
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-ink-dim sm:mb-8">
          Gameday hours, walk-in specials, and stylist news from the {shopInfo.name} Facebook page.
        </p>

        {showEmbed && (
          <div className="relative mb-4 overflow-hidden rounded-2xl border border-rim bg-bone">
            <iframe
              src={shopInfo.facebookEmbedUrl}
              title="Elevated Cuts on Facebook"
              className="h-[500px] w-full max-w-full border-0"
              style={{ overflow: 'hidden' }}
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              onLoad={() => setStatus('ready')}
              onError={() => setStatus('blocked')}
            />
            {status === 'pending' && <div className="absolute inset-0 animate-pulse bg-bone" aria-hidden="true" />}
          </div>
        )}

        {showCards && (
          <ul className="grid gap-4 sm:grid-cols-3">
            {shopHappenings.map(item => {
              const Icon = ICONS[item.id as keyof typeof ICONS] ?? IconClock
              return (
                <li key={item.id} className="flex items-start gap-4 rounded-2xl border border-rim bg-surface p-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-dim text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-tight text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-dim">{item.detail}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        )}

        <a
          href={shopInfo.facebookPageUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${BTN_PRIMARY} mt-4 w-full sm:w-auto`}
        >
          <IconFacebook className="h-5 w-5" />
          Follow on Facebook
          <IconArrowUpRight className="h-5 w-5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  )
}
