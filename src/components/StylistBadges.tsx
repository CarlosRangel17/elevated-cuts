import { acceptsWalkIns, type StylistConfig } from '../config/shopConfig'

const CHIP = 'inline-flex min-h-8 items-center rounded-full px-3 font-mono text-[10px] font-bold uppercase tracking-wider'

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
      <span className={`${CHIP} ${stylist.isAvailableToday ? 'bg-live-dim text-live' : 'bg-bone text-ink-faint'}`}>
        {stylist.isAvailableToday ? 'Available today' : 'Not in today'}
      </span>
    </div>
  )
}
