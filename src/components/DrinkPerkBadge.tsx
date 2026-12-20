import { shopStory } from '../config/shopConfig'
import { IconCup } from './icons'

export default function DrinkPerkBadge({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={`inline-flex min-h-12 max-w-full items-center gap-2 whitespace-normal rounded-xl bg-amber px-4 py-2 text-left font-display font-extrabold uppercase leading-tight tracking-wide text-on-amber ${
        compact ? 'text-base sm:text-lg' : 'text-lg sm:text-xl'
      }`}
    >
      <IconCup className="h-5 w-5 shrink-0" />
      <span>{shopStory.drinkPerk}</span>
    </p>
  )
}
