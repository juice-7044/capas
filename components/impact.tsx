'use client'

import { Reveal } from '@/components/reveal'
import { ShieldCheck, FileText, HeartHandshake } from 'lucide-react'

const COSTS = [
  { label: 'Pay for the cast, directors, designers, and crew', amount: '$91,000' },
  { label: 'Costumes, special effects, set, and props', amount: '$65,000' },
  { label: 'Theater and rehearsal space', amount: '$54,120' },
  { label: 'Set aside for surprises, about 10%', amount: '$22,880' },
  { label: 'Marketing, insurance, administration, and opening night', amount: '$17,000' },
  { label: 'Education program for students', amount: '$11,000' },
]

export function Impact() {
  return (
    <section id="impact" className="relative overflow-hidden bg-secondary py-28 text-secondary-foreground sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.1),transparent_60%)]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal className="max-w-2xl">
          <p className="font-label text-[0.7rem] text-cream/80 md:text-xs">What your gift pays for</p>
          <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight sm:text-5xl">
            What it takes to stage the whole play
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cream/80">
            Our goal is $261,000: $250,000 for the production and $11,000 for the education program.
            These are planning estimates, and we&apos;ll update them as the theater is booked and
            quotes come in.
          </p>
        </Reveal>

        <dl className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-cream/20 bg-cream/15 sm:grid-cols-2 lg:grid-cols-3">
          {COSTS.map((c) => (
            <div key={c.label} className="flex flex-col-reverse justify-end bg-purple-dark/80 p-8">
              <dt className="mt-3 text-base text-cream/85">{c.label}</dt>
              <dd className="font-display text-3xl font-semibold text-cream sm:text-4xl">
                {c.amount}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-cream/80">
          If we raise less, we can stage a shorter version, the opening scene and Act II, for
          $161,000 including the education program. If gifts fall short of that, we&apos;ll produce Act II
          in a smaller theater, with simpler costumes and effects.
        </p>

        <Reveal
          delay={120}
          className="mt-10 flex flex-col gap-6 rounded-2xl border border-cream/20 bg-purple-dark/60 p-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-cream/80">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-cream" /> 501(c)(3) nonprofit
            </span>
            <span className="inline-flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-cream" /> Tax-deductible to the extent the law allows
            </span>
            <span className="inline-flex items-center gap-2">
              <FileText className="h-4 w-4 text-cream" /> Financials public on request
            </span>
          </div>
          <a
            href="/donate"
            className="btn-green inline-flex shrink-0 items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-[1.03]"
          >
            Support the Play
          </a>
        </Reveal>
      </div>
    </section>
  )
}
