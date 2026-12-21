import { useState } from 'react'
import { type StylistConfig } from '../config/shopConfig'
import { useLiveShop } from '../live/LiveShopProvider'
import { IconArrowRight, IconArrowUpRight } from './icons'
import GradientText from './GradientText'
import SameDayDrawer from './SameDayDrawer'
import SectionHeading from './SectionHeading'
import StylistBadges from './StylistBadges'
import WhoIsInToday from './WhoIsInToday'
import { BTN_PRIMARY, CONTAINER } from './ui'

function StylistCard({ stylist, onContact }: { stylist: StylistConfig; onContact: (stylist: StylistConfig) => void }) {
  const { name, initials, role, badge, bio, imagePath, photoPosition, bookingUrl } = stylist

  return (
    <li className="flex flex-col overflow-hidden rounded-2xl border border-rim bg-surface">
      <div className="relative aspect-[5/4] bg-bone sm:aspect-[4/5]">
        {imagePath ? (
          <img
            src={imagePath}
            alt={`${name}, ${role}`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
            style={{ objectPosition: photoPosition }}
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2 border-2 border-dashed border-rim-strong bg-subtle"
            role="img"
            aria-label={`${name} — photo coming soon`}
          >
            <span className="font-display text-7xl font-extrabold text-ink-faint">{initials}</span>
            <span className="font-mono text-xs font-semibold uppercase tracking-widest text-ink-faint">
              Photo coming soon
            </span>
          </div>
        )}
        <span className="absolute left-4 top-4 rounded-lg bg-amber px-3 py-1 font-mono text-xs font-bold uppercase tracking-wide text-on-amber shadow-md">
          {badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <div>
          <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-ink">{name}</h3>
          <p className="mt-1 font-mono text-xs uppercase tracking-wider text-ink-faint">{role}</p>
        </div>
        <StylistBadges stylist={stylist} />
        <ul className="flex flex-wrap gap-2">
          {stylist.specialties.map(tag => (
            <li
              key={tag}
              className="rounded-full border border-rim bg-bone px-3 py-2 font-mono text-[10px] font-semibold uppercase tracking-wide text-ink"
            >
              {tag}
            </li>
          ))}
        </ul>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-ink-faint">
          {stylist.statusNote}
        </p>
        <p className="text-sm leading-relaxed text-ink-dim">{bio}</p>

        {bookingUrl ? (
          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${BTN_PRIMARY} mt-auto w-full`}
          >
            View Services & Book
            <IconArrowUpRight className="h-5 w-5" />
            <span className="sr-only"> (opens partner scheduler in a new tab)</span>
          </a>
        ) : (
          <button type="button" onClick={() => onContact(stylist)} className={`${BTN_PRIMARY} mt-auto w-full`}>
            Walk In / Contact
            <IconArrowRight className="h-5 w-5" />
          </button>
        )}
      </div>
    </li>
  )
}

export default function StylistGrid({ onContact }: { onContact: (stylist?: StylistConfig | null) => void }) {
  const [open, setOpen] = useState(false)
  const { stylists } = useLiveShop()

  return (
    <section id="team" className="border-y border-rim bg-subtle py-12 sm:py-16">
      <div className={CONTAINER}>
        <SectionHeading eyebrow="The Crew">
          Our <GradientText>Stylists</GradientText>
        </SectionHeading>

        <WhoIsInToday stylists={stylists} />

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
          className="mb-4 flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl bg-accent px-4 py-4 text-left text-on-accent sm:mb-4"
        >
          <span>
            <span className="block font-display text-2xl font-extrabold uppercase leading-none sm:text-3xl">
              First Available — Same-Day Cut
            </span>
            <span className="mt-2 block font-mono text-[11px] font-semibold uppercase tracking-wider opacity-80">
              Walk-in chairs, no appointment needed
            </span>
          </span>
          <IconArrowRight className="h-6 w-6 shrink-0" />
        </button>

        <ul className="grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {stylists.map(stylist => (
            <StylistCard key={stylist.id} stylist={stylist} onContact={onContact} />
          ))}
        </ul>
      </div>

      <SameDayDrawer
        open={open}
        onClose={() => setOpen(false)}
        onContact={stylist => {
          setOpen(false)
          onContact(stylist)
        }}
      />
    </section>
  )
}
