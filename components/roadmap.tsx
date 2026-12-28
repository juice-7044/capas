'use client'

import { Reveal } from '@/components/reveal'

const PHASES = [
  {
    phase: 'Now',
    title: 'Raising $261,000',
    body: 'We\u2019re raising the money to stage the full play and choosing a theater and dates.',
    active: true,
  },
  {
    phase: 'Next',
    title: 'Opening night',
    body: 'Six weeks of rehearsal, six planned shows, and daytime performances for students.',
    active: false,
  },
  {
    phase: 'After the play',
    title: 'A studio in the Bronx',
    body: 'We still plan to open a permanent studio with free classes. That campaign follows the play.',
    active: false,
  },
]

export function Roadmap() {
  return (
    <section id="roadmap" className="relative overflow-hidden bg-off-white py-28 sm:py-36">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-label text-[0.7rem] text-primary md:text-xs">The road ahead</p>
          <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            First the play. Then a home of our own.
          </h2>
        </Reveal>

        {/* Vertical timeline */}
        <ol className="relative mt-16 border-l border-border pl-8">
          {PHASES.map((p, i) => (
            <Reveal as="li" key={p.phase} delay={i * 140} className="relative pb-12 last:pb-0">
              <span
                className={`absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full ring-4 ring-off-white ${
                  p.active ? 'bg-primary' : 'border border-primary/40 bg-card'
                }`}
              >
                {p.active && (
                  <span className="h-2 w-2 animate-ping rounded-full bg-primary-foreground" />
                )}
              </span>
              <p className="font-display text-2xl font-semibold text-primary">{p.phase}</p>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">{p.title}</h3>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
