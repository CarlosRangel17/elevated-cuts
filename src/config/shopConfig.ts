export type BookingMode = 'appointment_only' | 'walk_ins_welcome' | 'both'

export interface StylistConfig {
  id: string
  name: string
  role: string
  /** Public path under /assets/stylists/. Null keeps the placeholder slot. */
  imagePath: string | null
  /** External scheduler. Empty string uses the in-app booking flow. */
  bookingUrl: string
  specialties: string[]
  bookingMode: BookingMode
  isAvailableToday: boolean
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

export const shopInfo = {
  name: 'Elevated Cuts',
  phone: '(806) 407-3129',
  tel: 'tel:+18064073129',
  sms: 'sms:+18064073129',
  address: '1018 Slide Road Suite 200, Lubbock, TX',
  email: 'elevatedcuts2024@gmail.com',
  facebookPageUrl: 'https://www.facebook.com/p/Elevated-Cuts-61557169880387/',
  facebookEmbedUrl:
    'https://www.facebook.com/plugins/page.php?href=https%3A%2F%2Fwww.facebook.com%2Fp%2FElevated-Cuts-61557169880387%2F&tabs=timeline&width=500&height=500&small_header=true&adapt_container_width=true&hide_cover=false&show_facepile=false',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1018+Slide+Road+Suite+200%2C+Lubbock%2C+TX',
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

export const stylistsConfig: StylistConfig[] = [
  {
    id: 'evelyn',
    name: 'Evelyn Rodriguez',
    role: 'Owner · Operator',
    imagePath: '/assets/stylists/evelyn-owner.webp',
    bookingUrl: '',
    specialties: ["Men's Cuts", 'Fades', 'Beard Trims'],
    bookingMode: 'both',
    isAvailableToday: true,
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
    bookingUrl: 'https://square.site',
    specialties: ['Brows & Facials', "Men's Facials"],
    bookingMode: 'appointment_only',
    isAvailableToday: true,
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
    bookingUrl: 'https://square.site',
    specialties: ['Fades', "Men's Cuts", 'Beard Trims'],
    bookingMode: 'both',
    isAvailableToday: true,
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
    initials: 'LA',
    badge: 'Now Booking',
    bio: 'Our newest stylist is now taking appointments. Photo coming soon.',
    photoPosition: '50% 50%',
  },
]

export function specialtyLine(stylist: StylistConfig): string {
  return stylist.specialties.join(' · ')
}

export function acceptsWalkIns(stylist: StylistConfig): boolean {
  return stylist.bookingMode === 'walk_ins_welcome' || stylist.bookingMode === 'both'
}

export function sameDayStylists(): StylistConfig[] {
  return stylistsConfig
    .filter(acceptsWalkIns)
    .sort((a, b) => Number(b.isAvailableToday) - Number(a.isAvailableToday) || a.name.localeCompare(b.name))
}
