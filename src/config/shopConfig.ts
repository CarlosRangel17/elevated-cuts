export type BookingMode = 'appointment_only' | 'walk_ins_welcome' | 'both'

export const TODAY_STATUSES = [
  'Walk-Ins Open',
  'By Appointment',
  'Booked Today',
  'Off Today',
] as const

export type TodayStatus = (typeof TODAY_STATUSES)[number]

export interface StylistConfig {
  id: string
  name: string
  role: string
  /** Public path under /assets/stylists/. Null keeps the placeholder slot. */
  imagePath: string | null
  /** External Square scheduler. Empty string opens the walk-in contact sheet. */
  bookingUrl: string
  specialties: string[]
  bookingMode: BookingMode
  isAvailableToday: boolean
  todayStatus: TodayStatus
  statusNote: string
  initials: string
  badge: string
  bio: string
  /** CSS object-position so faces stay in frame under object-cover. */
  photoPosition: string
}

export interface Happening {
  id: string
  title: string
  detail: string
}

export interface StartingAtService {
  id: string
  name: string
  startingAt: number
  detail: string
}

export const shopInfo = {
  name: 'Elevated Cuts',
  phone: '(806) 407-3129',
  tel: 'tel:+18064073129',
  sms: 'sms:+18064073129',
  address: '1018 Slide Road Suite 200, Lubbock, TX',
  email: 'elevatedcuts2024@gmail.com',
  facebookPageUrl: 'https://www.facebook.com/p/Elevated-Cuts-61557169880387/',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1018+Slide+Road+Suite+200%2C+Lubbock%2C+TX',
} as const

/**
 * Optional published Google Sheet CSV URLs from Vite env.
 * Empty, missing, or failed fetches keep the local stylistsConfig and
 * startingAtServices fallbacks.
 *
 * Stylist headers: id, todayStatus, statusNote, bookingUrl
 * Service headers: id, name, startingAt, detail
 * A combined sheet may include recordType=stylist|service.
 */
export const googleSheetCsvUrl = import.meta.env.VITE_STYLISTS_CSV_URL?.trim() || ''

/** Optional second published CSV for the Starting At services tab. */
export const googleSheetServicesCsvUrl = import.meta.env.VITE_SERVICES_CSV_URL?.trim() || ''

export const shopStory = {
  quote:
    'We are a small barber shop with amazing experienced stylists. We each have over 18 years experience. Great quality haircuts at an affordable price! We offer a welcoming family environment for the whole family to tag along. Please help support local! We would love to have you!',
  drinkPerk: 'Free Drink With Every Cut: Water, Soda, Kid Drink, or Beer.',
} as const

export const shopHappenings: Happening[] = [
  {
    id: 'gameday-hours',
    title: 'Gameday Hours',
    detail: 'Regular shop hours hold on Red Raider weekends. Call ahead on kickoff day and we will tell you who is in the chair.',
  },
  {
    id: 'walk-in-specials',
    title: 'Walk-In Specials',
    detail: 'Same-day cuts are open with every stylist marked Walk-Ins Welcome. First available gets you in without a long wait.',
  },
  {
    id: 'stylist-spotlights',
    title: 'Stylist Spotlights',
    detail: 'Alexis is booking brows and facials. Laura is the newest chair and takes appointments.',
  },
]

/**
 * Texas Tech 2026 football dates in America/Chicago.
 * Kickoff dates follow the published texastech.com 2026 schedule,
 * including the Big 12 Championship and the CFP first round.
 * Auto-Gameday treats Friday–Sunday games as the whole weekend.
 */
export const redRaiderGameDates = [
  '2026-09-05',
  '2026-09-12',
  '2026-09-18',
  '2026-09-26',
  '2026-10-03',
  '2026-10-17',
  '2026-10-24',
  '2026-10-31',
  '2026-11-07',
  '2026-11-14',
  '2026-11-21',
  '2026-11-26',
  '2026-12-04',
  '2026-12-19',
] as const

export const startingAtServices: StartingAtService[] = [
  {
    id: 'mens-cuts',
    name: "Men's Cuts & Fades",
    startingAt: 32,
    detail: 'Fades, tapers, and classic cuts',
  },
  {
    id: 'beard-trims',
    name: 'Beard Trims',
    startingAt: 10,
    detail: 'Shape, line-up, and clean edges',
  },
  {
    id: 'kids-cuts',
    name: 'Kids Cuts',
    startingAt: 28,
    detail: 'Patient cuts for the whole family',
  },
  {
    id: 'hot-towel',
    name: 'Hot Towel & Scalp Treatments',
    startingAt: 5,
    detail: 'Finish work after the cut',
  },
  {
    id: 'waxing',
    name: 'Waxing',
    startingAt: 10,
    detail: 'Brows and detail waxing',
  },
]

export const stylistsConfig: StylistConfig[] = [
  {
    id: 'evelyn',
    name: 'Evelyn Rodriguez',
    role: 'Owner · Operator',
    imagePath: '/assets/stylists/evelyn-owner.webp',
    bookingUrl: 'https://cuts-by-evelyn.square.site/',
    specialties: ["Men's Cuts", 'Fades', 'Beard Trims'],
    bookingMode: 'both',
    isAvailableToday: true,
    todayStatus: 'Walk-Ins Open',
    statusNote: 'Open until 6 PM',
    initials: 'ER',
    badge: '18+ Yrs Experience',
    bio: 'Owner and operator with 18+ years behind the chair. Sharp fades, clean tapers, built to last.',
    photoPosition: '72% 18%',
  },
  {
    id: 'alexis',
    name: 'Alexis',
    role: 'Licensed Esthetician',
    imagePath: '/assets/stylists/alexis-facials-stylist.webp',
    bookingUrl: 'https://brilla-by-alexis.square.site/',
    specialties: ['Brows & Facials', "Men's Facials"],
    bookingMode: 'appointment_only',
    isAvailableToday: true,
    todayStatus: 'By Appointment',
    statusNote: 'Facials and brows by booking',
    initials: 'AL',
    badge: 'Skin & Brow Specialist',
    bio: "Founder of Brilla by Alexis. Men's facials, custom brow mapping, and specialized skin treatments.",
    photoPosition: '25% 25%',
  },
  {
    id: 'angela',
    name: 'Angela',
    role: 'Stylist',
    imagePath: '/assets/stylists/angie-stylist.webp',
    bookingUrl: '',
    specialties: ["Men's Cuts", "Kids' Cuts"],
    bookingMode: 'walk_ins_welcome',
    isAvailableToday: true,
    todayStatus: 'Walk-Ins Open',
    statusNote: 'Walk-ins welcome today',
    initials: 'AN',
    badge: 'Stylist',
    bio: "Classic men's cuts and kids' cuts. Walk-ins welcome.",
    photoPosition: '38% 20%',
  },
  {
    id: 'melinda',
    name: 'Melinda',
    role: 'Stylist',
    imagePath: '/assets/stylists/melina-stylist.webp',
    bookingUrl: '',
    specialties: ["Men's Cuts", 'Buzz Cuts', 'Fades'],
    bookingMode: 'walk_ins_welcome',
    isAvailableToday: true,
    todayStatus: 'Walk-Ins Open',
    statusNote: 'Walk-ins welcome today',
    initials: 'ME',
    badge: 'Stylist',
    bio: 'Clean, dependable cuts from buzz cuts to fades. Walk-ins welcome.',
    photoPosition: '66% 30%',
  },
  {
    id: 'princess',
    name: 'Princess',
    role: 'Stylist',
    imagePath: '/assets/stylists/princess-stylist.webp',
    bookingUrl: 'https://princess-elevatedcutslbk.square.site/s/appointments',
    specialties: ['Fades', "Men's Cuts", 'Beard Trims'],
    bookingMode: 'both',
    isAvailableToday: true,
    todayStatus: 'Walk-Ins Open',
    statusNote: 'Walk-ins and Square booking',
    initials: 'PR',
    badge: 'Stylist',
    bio: 'Detail-first fades, cuts, and beard work.',
    photoPosition: '55% 40%',
  },
  {
    id: 'laura',
    name: 'Laura',
    role: 'New to the Team',
    imagePath: null,
    bookingUrl: '',
    specialties: ['Haircuts', 'Evening Appointments'],
    bookingMode: 'appointment_only',
    isAvailableToday: true,
    todayStatus: 'By Appointment',
    statusNote: 'Now booking appointments',
    initials: 'LA',
    badge: 'Now Booking',
    bio: 'Our newest stylist is now taking appointments. Photo coming soon.',
    photoPosition: '50% 50%',
  },
]

export function isTodayStatus(value: string): value is TodayStatus {
  return (TODAY_STATUSES as readonly string[]).includes(value)
}

export function availableFromStatus(status: TodayStatus): boolean {
  return status === 'Walk-Ins Open' || status === 'By Appointment'
}

export function specialtyLine(stylist: StylistConfig): string {
  return stylist.specialties.join(' · ')
}

export function acceptsWalkIns(stylist: StylistConfig): boolean {
  return stylist.bookingMode === 'walk_ins_welcome' || stylist.bookingMode === 'both'
}

export function sameDayStylists(list: StylistConfig[] = stylistsConfig): StylistConfig[] {
  return list
    .filter(stylist => acceptsWalkIns(stylist) && stylist.todayStatus === 'Walk-Ins Open')
    .sort((a, b) => Number(b.isAvailableToday) - Number(a.isAvailableToday) || a.name.localeCompare(b.name))
}

const FACEBOOK_EMBED_MIN = 280
const FACEBOOK_EMBED_MAX = 500
const FACEBOOK_EMBED_SMALL = 340
const FACEBOOK_SMALL_VIEWPORT = 420

/** Clamp the Facebook Page Plugin width so the iframe never overflows its slot. */
export function clampFacebookEmbedWidth(containerWidth: number, viewportWidth = containerWidth): number {
  const measured = Math.floor(containerWidth)
  const capped = viewportWidth < FACEBOOK_SMALL_VIEWPORT
    ? Math.min(measured, FACEBOOK_EMBED_SMALL)
    : measured
  return Math.min(FACEBOOK_EMBED_MAX, Math.max(FACEBOOK_EMBED_MIN, capped || FACEBOOK_EMBED_MIN))
}

export function shopSmsUrl(stylistName?: string): string {
  const body = stylistName
    ? `Hi Elevated Cuts, I'd like to book with ${stylistName}.`
    : "Hi Elevated Cuts, I'd like to book a cut."
  return `${shopInfo.sms}?body=${encodeURIComponent(body)}`
}

export function facebookEmbedUrl(width: number): string {
  const clamped = Math.min(FACEBOOK_EMBED_MAX, Math.max(FACEBOOK_EMBED_MIN, Math.round(width)))
  const params = new URLSearchParams({
    href: shopInfo.facebookPageUrl,
    tabs: 'timeline',
    width: String(clamped),
    height: '500',
    small_header: 'true',
    adapt_container_width: 'true',
    hide_cover: 'false',
    show_facepile: 'false',
  })
  return `https://www.facebook.com/plugins/page.php?${params.toString()}`
}
