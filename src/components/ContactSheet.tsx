import { useEffect, useRef, type KeyboardEvent } from 'react'
import { shopInfo, shopSmsUrl, type StylistConfig, type TodayStatus } from '../config/shopConfig'
import { IconMessage, IconPhone, IconPin, IconX } from './icons'
import { BTN_GHOST, BTN_PRIMARY } from './ui'

interface ContactSheetProps {
  open: boolean
  stylist?: StylistConfig | null
  onClose: () => void
}

const STATUS_CLASS: Record<TodayStatus, string> = {
  'Walk-Ins Open': 'bg-live-dim text-live',
  'By Appointment': 'bg-accent-dim text-accent',
  'Booked Today': 'bg-gold-dim text-gold',
  'Off Today': 'bg-bone text-ink-faint',
}

export default function ContactSheet({ open, stylist = null, onClose }: ContactSheetProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose

  useEffect(() => {
    if (!open) return
    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKey = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onCloseRef.current()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus()
    }
  }, [open])

  if (!open) return null

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Tab' || !dialogRef.current) return
    const nodes = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    if (nodes.length === 0) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  const title = stylist ? stylist.name : 'Walk In / Contact'
  const smsHref = shopSmsUrl(stylist?.name)

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-sheet-title"
        onKeyDown={onKeyDown}
        className="sheet-up absolute inset-x-0 bottom-0 max-h-[90svh] overflow-y-auto overscroll-contain rounded-t-3xl border border-rim bg-canvas shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rim bg-canvas px-4 py-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
              {stylist ? 'Walk-in chair' : 'Same-day cuts'}
            </p>
            <h2 id="contact-sheet-title" className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
              {title}
            </h2>
            <p className="mt-2 text-sm text-ink-dim">
              {stylist
                ? `${stylist.role} at ${shopInfo.name}.`
                : `Call, text, or visit ${shopInfo.name} for a same-day cut.`}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-rim-strong text-ink"
          >
            <IconX className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-col gap-4 px-4 py-4 pb-[max(16px,env(safe-area-inset-bottom))]">
          {stylist && (
            <div className="rounded-2xl border border-rim bg-surface p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`inline-flex min-h-8 items-center rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-wider ${STATUS_CLASS[stylist.todayStatus]}`}>
                  {stylist.todayStatus}
                </span>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
                  {stylist.statusNote}
                </span>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {stylist.specialties.map(tag => (
                  <li
                    key={tag}
                    className="rounded-full border border-rim bg-bone px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-relaxed text-ink-dim">{stylist.bio}</p>
            </div>
          )}

          <div className="flex flex-col gap-2">
            <a href={shopInfo.tel} className={`${BTN_PRIMARY} w-full`}>
              <IconPhone className="h-5 w-5" />
              Call Shop {shopInfo.phone}
            </a>
            <a href={smsHref} className={`${BTN_GHOST} w-full`}>
              <IconMessage className="h-5 w-5" />
              Text Shop
            </a>
            <a
              href={shopInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BTN_GHOST} w-full`}
            >
              <IconPin className="h-5 w-5" />
              Get Directions
              <span className="sr-only"> to {shopInfo.address} (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
