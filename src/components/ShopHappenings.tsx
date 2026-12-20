import { useEffect, useRef, useState } from 'react'
import {
  clampFacebookEmbedWidth,
  facebookEmbedUrl,
  shopHappenings,
  shopInfo,
} from '../config/shopConfig'
import GradientText from './GradientText'
import { IconArrowUpRight, IconClock, IconDoor, IconFacebook, IconUser } from './icons'
import SectionHeading from './SectionHeading'
import WhyElevatedCuts from './WhyElevatedCuts'
import { BTN_PRIMARY, CONTAINER } from './ui'

const ICONS = {
  'gameday-hours': IconClock,
  'walk-in-specials': IconDoor,
  'stylist-spotlights': IconUser,
} as const

type EmbedStatus = 'idle' | 'pending' | 'ready' | 'blocked'

function useFacebookEmbedWidth() {
  const frameRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(() =>
    typeof window === 'undefined' ? 500 : clampFacebookEmbedWidth(window.innerWidth - 32, window.innerWidth),
  )

  useEffect(() => {
    const node = frameRef.current
    if (!node) return

    let timer = 0
    const measure = () => {
      if (node.clientWidth < 1) return
      const next = clampFacebookEmbedWidth(node.clientWidth, window.innerWidth)
      setWidth(current => (Math.abs(current - next) < 8 ? current : next))
    }

    measure()
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer)
      timer = window.setTimeout(measure, 120)
    })
    observer.observe(node)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.clearTimeout(timer)
    }
  }, [])

  return { frameRef, width }
}

export default function ShopHappenings() {
  const sectionRef = useRef<HTMLElement>(null)
  const { frameRef, width } = useFacebookEmbedWidth()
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
  const embedSrc = facebookEmbedUrl(width)

  return (
    <section id="happenings" ref={sectionRef} className="overflow-x-clip py-12 sm:py-16">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="From the Shop">
          Shop <GradientText>Happenings</GradientText>
        </SectionHeading>
        <p className="mb-6 max-w-2xl text-base leading-relaxed text-ink-dim sm:mb-8">
          Gameday hours, walk-in specials, and stylist news from the {shopInfo.name} Facebook page.
        </p>

        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <div ref={frameRef} className="mx-auto w-full max-w-[500px]">
              {showEmbed && (
                <div className="relative overflow-hidden rounded-2xl border border-rim bg-bone">
                  <iframe
                    key={embedSrc}
                    src={embedSrc}
                    title="Elevated Cuts on Facebook"
                    width={width}
                    height={500}
                    className="mx-auto block h-[500px] max-w-full border-0"
                    style={{ width, overflow: 'hidden' }}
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
                <ul className="grid gap-4">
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
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <WhyElevatedCuts />
          </div>
        </div>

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
