import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { isRedRaiderGameday } from '../lib/gameday'

export type Palette = 'classic' | 'gameday'
export type PalettePreference = 'auto' | Palette

const SCHEME_KEY = 'elevated-cuts-theme'
const PALETTE_KEY = 'elevated-cuts-palette'

interface ThemeValue {
  dark: boolean
  toggleDark: () => void
  palette: Palette
  preference: PalettePreference
  isAutoGameday: boolean
  setPalette: (palette: Palette) => void
}

const ThemeContext = createContext<ThemeValue | null>(null)

export function useTheme(): ThemeValue {
  const value = useContext(ThemeContext)
  if (!value) throw new Error('useTheme must be used within ThemeProvider')
  return value
}

function loadDark(): boolean {
  try {
    const saved = localStorage.getItem(SCHEME_KEY)
    if (saved === 'dark' || saved === 'light') return saved === 'dark'
  } catch { /* storage unavailable */ }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
}

function loadPreference(): PalettePreference {
  try {
    const saved = localStorage.getItem(PALETTE_KEY)
    if (saved === 'auto' || saved === 'classic' || saved === 'gameday') return saved
  } catch { /* storage unavailable */ }
  return 'auto'
}

function resolvePalette(preference: PalettePreference, auto: boolean): Palette {
  if (preference === 'auto') return auto ? 'gameday' : 'classic'
  return preference
}

export default function ThemeProvider({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(loadDark)
  const [preference, setPreference] = useState<PalettePreference>(loadPreference)
  const [now, setNow] = useState(() => new Date())
  const isAutoGameday = isRedRaiderGameday(now)
  const palette = resolvePalette(preference, isAutoGameday)

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(id)
  }, [])

  useLayoutEffect(() => {
    const root = document.documentElement
    root.classList.toggle('dark', dark)
    root.dataset.palette = palette
    try { localStorage.setItem(SCHEME_KEY, dark ? 'dark' : 'light') } catch { /* ignore */ }
    try { localStorage.setItem(PALETTE_KEY, preference) } catch { /* ignore */ }
  }, [dark, palette, preference])

  const toggleDark = useCallback(() => setDark(value => !value), [])

  const setPalette = useCallback((next: Palette) => {
    const scheduled: Palette = isRedRaiderGameday(new Date()) ? 'gameday' : 'classic'
    setPreference(next === scheduled ? 'auto' : next)
  }, [])

  const value = useMemo<ThemeValue>(() => ({
    dark,
    toggleDark,
    palette,
    preference,
    isAutoGameday,
    setPalette,
  }), [dark, toggleDark, palette, preference, isAutoGameday, setPalette])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
