import { useEffect, useRef, type KeyboardEvent } from 'react'
import { sameDayStylists, shopInfo, type StylistConfig } from '../config/shopConfig'
import { useLiveShop } from '../live/LiveShopProvider'
import { IconArrowUpRight, IconMessage, IconPhone, IconX } from './icons'
import StylistBadges from './StylistBadges'
import { BTN_GHOST, BTN_PRIMARY } from './ui'

interface SameDayDrawerProps {
  open: boolean
  onClose: () => void
  onContact: (stylist: StylistConfig) => void
}

function Portrait({ stylist }: { stylist: StylistConfig }) {
  if (stylist.imagePath) {
    return (
      <img
        src={stylist.imagePath}
        alt=""
        className="h-full w-full object-cover"
        style={{ objectPosition: stylist.photoPosition }}
      />
    )
  }
  return (
    <span className="font-display text-3xl font-extrabold text-ink-faint">{stylist.initials}</span>
  )
}

function ShopContact() {
  return (
    <div className="grid grid-cols-2 gap-2" role="group" aria-label="Call or text the shop">
      <a href={shopInfo.tel} className={`${BTN_GHOST} w-full`}>
        <IconPhone className="h-5 w-5" />
        Call
      </a>
      <a href={shopInfo.sms} className={`${BTN_GHOST} w-full`}>
        <IconMessage className="h-5 w-5" />
        Text
      </a>
    </div>
  )
}

export default function SameDayDrawer({ open, onClose, onContact }: SameDayDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const onCloseRef = useRef(onClose)
  onCloseRef.current = onClose
  const { stylists: liveStylists } = useLiveShop()
  const stylists = sameDayStylists(liveStylists)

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

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="same-day-title"
        onKeyDown={onKeyDown}
        className="sheet-up absolute inset-x-0 bottom-0 max-h-[90svh] overflow-y-auto overscroll-contain rounded-t-3xl border border-rim bg-canvas shadow-2xl"
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-rim bg-canvas px-4 py-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">Walk-ins</p>
            <h2 id="same-day-title" className="font-display text-3xl font-extrabold uppercase leading-none text-ink">
              First Available
            </h2>
            <p className="mt-2 text-sm text-ink-dim">Same-day chairs at {shopInfo.name}.</p>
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
          {stylists.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-rim-strong bg-surface p-4 text-center">
              <h3 className="font-display text-3xl font-extrabold uppercase text-ink">No walk-in chairs right now</h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink-dim">
                Every stylist is appointment only. Call or text the shop at {shopInfo.phone} and we will find you a same-day spot.
              </p>
              <div className="mt-4">
                <ShopContact />
              </div>
            </div>
          ) : (
            <ul className="flex flex-col gap-4">
              {stylists.map(stylist => (
                <li key={stylist.id} className="rounded-2xl border border-rim bg-surface p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-bone">
                      <Portrait stylist={stylist} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-ink">{stylist.name}</h3>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-ink-faint">{stylist.role}</p>
                    </div>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {stylist.specialties.map(tag => (
                      <li key={tag} className="rounded-full border border-rim bg-bone px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink-dim">
                        {tag}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <StylistBadges stylist={stylist} />
                  </div>

                  <div className="mt-4 flex flex-col gap-2">
                    {stylist.bookingUrl ? (
                      <a
                        href={stylist.bookingUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`${BTN_PRIMARY} w-full`}
                      >
                        Book Today
                        <IconArrowUpRight className="h-5 w-5" />
                        <span className="sr-only"> (opens partner scheduler in a new tab)</span>
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onContact(stylist)}
                        className={`${BTN_PRIMARY} w-full`}
                      >
                        Walk In / Contact
                      </button>
                    )}
                    <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-faint">
                      Call / Text Shop · {shopInfo.phone}
                    </p>
                    <ShopContact />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
