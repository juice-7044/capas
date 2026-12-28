import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { SPONSOR_LEVELS } from '@/lib/sponsor-levels'
import { Check } from 'lucide-react'

export function Sponsorships({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section
      id="partnerships"
      className={cn('relative overflow-hidden bg-muted', showIntro ? 'py-28 sm:py-36' : 'py-20 sm:py-28')}
    >
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-label text-[0.7rem] text-primary md:text-xs">Sponsor the play</p>
          {showIntro ? (
            <>
              <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Help stage The Children&apos;s Legacy.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
                Sponsors will help us stage the whole play, pay the artists, and bring students to
                see it. Levels start at $1,000 and are open to people and companies.
              </p>
            </>
          ) : (
            <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
              Sponsor levels
            </h2>
          )}
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
          {SPONSOR_LEVELS.map((level, i) => (
            <Reveal
              key={level.name}
              delay={i * 100}
              className={cn(
                'flex flex-col rounded-2xl border border-border bg-card p-7',
                i < 3 ? 'lg:col-span-2' : 'lg:col-span-3',
              )}
            >
              <h3 className="font-display text-xl font-semibold text-foreground">{level.name}</h3>
              <p className="mt-3 font-display text-3xl font-semibold text-primary">{level.price}</p>

              <ul className="mt-6 flex flex-1 flex-col gap-3">
                {level.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span className="text-muted-foreground">{perk}</span>
                  </li>
                ))}
              </ul>

              <a
                href="/partnerships#inquire"
                className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.03]"
              >
                Book a call
              </a>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 max-w-3xl space-y-3 text-sm leading-relaxed text-muted-foreground">
          <p>
            You can also give goods or services, such as printing, catering, set materials,
            equipment, or transport. We&apos;ll recognize them at the level that matches their value.
          </p>
          <p>
            Gifts are tax-deductible to the extent the law allows. The value of tickets and other
            benefits is not deductible.
          </p>
        </div>
      </div>
    </section>
  )
}
