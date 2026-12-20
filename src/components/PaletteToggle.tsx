import { useTheme } from '../theme/ThemeProvider'

const SEGMENT =
  'inline-flex h-12 min-w-12 items-center justify-center px-2 font-mono text-[11px] font-bold uppercase tracking-wider sm:px-3'

export default function PaletteToggle() {
  const { palette, preference, isAutoGameday, setPalette } = useTheme()
  const auto = preference === 'auto' && isAutoGameday && palette === 'gameday'

  return (
    <div
      role="group"
      aria-label="Brand palette"
      className="inline-flex h-12 shrink-0 overflow-hidden rounded-full border border-rim-strong bg-surface"
    >
      <button
        type="button"
        aria-pressed={palette === 'classic'}
        aria-label="Classic Barbershop"
        onClick={() => setPalette('classic')}
        className={`${SEGMENT} ${palette === 'classic' ? 'bg-accent text-on-accent' : 'text-ink-dim hover:text-ink'}`}
      >
        <span className="xl:hidden">Shop</span>
        <span className="hidden xl:inline">Classic</span>
      </button>
      <button
        type="button"
        aria-pressed={palette === 'gameday'}
        aria-label={auto ? 'Texas Tech Gameday, on automatically this weekend' : 'Texas Tech Gameday'}
        onClick={() => setPalette('gameday')}
        className={`${SEGMENT} gap-2 ${palette === 'gameday' ? 'bg-accent text-on-accent' : 'text-ink-dim hover:text-ink'}`}
      >
        <span className="xl:hidden">TTU</span>
        <span className="hidden xl:inline">Gameday</span>
        {auto && <span className="text-[9px] tracking-widest">Auto</span>}
      </button>
    </div>
  )
}
