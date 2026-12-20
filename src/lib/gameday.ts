import { redRaiderGameDates } from '../config/shopConfig'

const CHICAGO = 'America/Chicago'
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

interface ChicagoDate {
  iso: string
  weekday: number
}

function chicagoDate(date: Date): ChicagoDate {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: CHICAGO,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
  }).formatToParts(date)
  const pick = (type: string) => parts.find(part => part.type === type)?.value ?? ''
  return {
    iso: `${pick('year')}-${pick('month')}-${pick('day')}`,
    weekday: Math.max(0, WEEKDAYS.indexOf(pick('weekday'))),
  }
}

function dateFromIso(iso: string): Date {
  const [year, month, day] = iso.split('-').map(Number)
  return new Date(Date.UTC(year, month - 1, day, 18, 0, 0))
}

function addDays(iso: string, days: number): string {
  const [year, month, day] = iso.split('-').map(Number)
  return chicagoDate(new Date(Date.UTC(year, month - 1, day + days, 18, 0, 0))).iso
}

/** Game date, plus Friday–Sunday when the game itself lands on that weekend. */
export function gamedayWindow(gameIso: string): string[] {
  const { weekday } = chicagoDate(dateFromIso(gameIso))
  if (weekday !== 5 && weekday !== 6 && weekday !== 0) return [gameIso]
  const fridayOffset = weekday === 5 ? 0 : weekday === 6 ? -1 : -2
  const friday = addDays(gameIso, fridayOffset)
  return [friday, addDays(friday, 1), addDays(friday, 2)]
}

let cachedWindow: Set<string> | null = null

export function gamedayDateSet(games: readonly string[] = redRaiderGameDates): Set<string> {
  if (cachedWindow && games === redRaiderGameDates) return cachedWindow
  const dates = new Set<string>()
  for (const game of games) {
    for (const iso of gamedayWindow(game)) dates.add(iso)
  }
  if (games === redRaiderGameDates) cachedWindow = dates
  return dates
}

export function isRedRaiderGameday(date = new Date(), games?: readonly string[]): boolean {
  return gamedayDateSet(games).has(chicagoDate(date).iso)
}
