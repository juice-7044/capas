'use client'

import { useState } from 'react'
import { Reveal } from '@/components/reveal'
import { cn } from '@/lib/utils'
import { zeffyDonate } from '@/lib/site'

const AMOUNTS = [1, 5, 25, 100]

export function Community() {
  const [amount, setAmount] = useState<number>(1)

  return (
    <section id="community" className="relative bg-off-white py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="font-label text-[0.7rem] text-primary md:text-xs">The founding audience</p>
          <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">
            Take the first seat. Fund the first chair.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            We reopen when the room fills. Every gift, from $1 up, is a name on the founding wall and
            a minute of instruction waiting for a Bronx student the day the doors open.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-[minmax(0,380px)_1fr] lg:items-start">
          {/* Donation card */}
          <Reveal className="rounded-2xl border border-primary/25 bg-card p-8">
            <h3 className="font-display text-2xl font-semibold text-foreground">Fund a chair</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              $1 = one minute of free arts education, held for opening day.
            </p>

            <div className="mt-6 grid grid-cols-4 gap-2">
              {AMOUNTS.map((a) => (
                <button
                  key={a}
                  type="button"
                  onClick={() => setAmount(a)}
                  className={cn(
                    'rounded-lg border py-2.5 text-sm font-semibold transition-colors',
                    amount === a
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border text-foreground hover:border-primary/50',
                  )}
                >
                  ${a}
                </button>
              ))}
            </div>

            <label className="mt-4 block text-sm">
              <span className="sr-only">Custom amount</span>
              <div className="flex items-center gap-2 rounded-lg border border-border px-3 focus-within:border-primary">
                <span className="text-muted-foreground">$</span>
                <input
                  type="number"
                  min={1}
                  value={amount}
                  onChange={(e) => setAmount(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full bg-transparent py-2.5 text-foreground outline-none"
                  aria-label="Donation amount in dollars"
                />
              </div>
            </label>

            <a
              href={zeffyDonate(amount)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-green mt-5 flex w-full items-center justify-center rounded-full py-3.5 text-base font-semibold transition-transform hover:scale-[1.02]"
            >
              Give ${amount} &amp; fund a chair
            </a>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              501(c)(3) · tax-deductible · secure checkout via Zeffy
            </p>
          </Reveal>

          {/* Donor wall: list real donors here, with their permission. */}
          <Reveal delay={120} className="rounded-2xl border border-border bg-card p-8">
            <h3 className="font-display text-2xl font-semibold text-foreground">
              The founding wall
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              This space is reserved for the people who help us reopen. We&apos;ll share founding
              donors&apos; names here, with their permission.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
