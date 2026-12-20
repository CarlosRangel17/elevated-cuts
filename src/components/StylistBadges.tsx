import { acceptsWalkIns, type StylistConfig, type TodayStatus } from '../config/shopConfig'

const CHIP = 'inline-flex min-h-8 items-center rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-wider'

const STATUS_CLASS: Record<TodayStatus, string> = {
  'Walk-Ins Open': 'bg-live-dim text-live',
  'By Appointment': 'bg-accent-dim text-accent',
  'Booked Today': 'bg-gold-dim text-gold',
  'Off Today': 'bg-bone text-ink-faint',
}

export default function StylistBadges({ stylist }: { stylist: StylistConfig }) {
  const walkIn = acceptsWalkIns(stylist)
  const appointment = stylist.bookingMode === 'appointment_only' || stylist.bookingMode === 'both'

  return (
    <div className="flex flex-wrap gap-2">
      {walkIn && <span className={`${CHIP} bg-live-dim text-live`}>Walk-Ins Welcome</span>}
      {appointment && (
        <span className={`${CHIP} border border-rim-strong text-ink-dim`}>Appointment Only</span>
      )}
      {stylist.bookingUrl && (
        <span className={`${CHIP} bg-accent-dim text-accent`}>Elevated Cuts Partner</span>
      )}
      <span className={`${CHIP} ${STATUS_CLASS[stylist.todayStatus]}`}>
        {stylist.todayStatus}
      </span>
    </div>
  )
}
