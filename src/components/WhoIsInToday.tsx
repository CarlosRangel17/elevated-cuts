import type { StylistConfig, TodayStatus } from '../config/shopConfig'

const STATUS_CLASS: Record<TodayStatus, string> = {
  'Walk-Ins Open': 'bg-live-dim text-live',
  'By Appointment': 'bg-accent-dim text-accent',
  'Booked Today': 'bg-gold-dim text-gold',
  'Off Today': 'bg-bone text-ink-faint',
}

export default function WhoIsInToday({ stylists }: { stylists: StylistConfig[] }) {
  return (
    <div className="mb-6 overflow-hidden rounded-2xl border border-rim bg-surface">
      <div className="border-b border-rim px-4 py-3 sm:px-6">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">Live Chair Status</p>
        <h3 className="font-display text-3xl font-extrabold uppercase leading-none text-ink">Who&apos;s In Today</h3>
      </div>
      <ul className="divide-y divide-rim">
        {stylists.map(stylist => (
          <li key={stylist.id} className="flex min-h-14 items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-display text-xl font-bold uppercase leading-none text-ink">{stylist.name}</p>
              <p className="mt-1 truncate font-mono text-[11px] uppercase tracking-wider text-ink-faint">
                {stylist.statusNote}
              </p>
            </div>
            <span className={`inline-flex min-h-8 shrink-0 items-center rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-wider ${STATUS_CLASS[stylist.todayStatus]}`}>
              {stylist.todayStatus}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
