import { shopStory } from '../config/shopConfig'
import DrinkPerkBadge from './DrinkPerkBadge'
import GradientText from './GradientText'

const PERKS = [
  { title: '18+ years each', detail: 'Experienced stylists behind every chair.' },
  { title: 'Family welcome', detail: 'Bring the whole family along for the visit.' },
  { title: 'Support local', detail: 'A small Lubbock shop built on neighborhood trust.' },
] as const

export default function WhyElevatedCuts() {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-rim bg-surface p-4 sm:p-6">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold">The Shop</p>
      <h3 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none text-ink">
        Why <GradientText>Elevated Cuts</GradientText>
      </h3>
      <blockquote className="mt-4 text-base leading-relaxed text-ink-dim">
        {shopStory.quote}
      </blockquote>
      <div className="mt-4">
        <DrinkPerkBadge compact />
      </div>
      <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-rim bg-rim">
        {PERKS.map(perk => (
          <li key={perk.title} className="bg-bone px-4 py-3">
            <p className="font-display text-xl font-bold uppercase leading-tight text-ink">{perk.title}</p>
            <p className="mt-1 text-sm text-ink-dim">{perk.detail}</p>
          </li>
        ))}
      </ul>
    </article>
  )
}
