'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { GiveButton } from '@/components/give-button'

const PRESETS = [1, 25, 50, 100, 250, 500]

export function DonateWidget() {
  const [amount, setAmount] = useState(50)
  const [recurring, setRecurring] = useState(false)

  return (
    <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="flex gap-2 rounded-full bg-muted p-1">
        <button
          type="button"
          onClick={() => setRecurring(false)}
          className={cn(
            'flex-1 rounded-full py-2 text-sm font-semibold transition-colors',
            !recurring ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
          )}
        >
          One-time
        </button>
        <button
          type="button"
          onClick={() => setRecurring(true)}
          className={cn(
            'flex-1 rounded-full py-2 text-sm font-semibold transition-colors',
            recurring ? 'bg-primary text-primary-foreground' : 'text-muted-foreground',
          )}
        >
          Monthly
        </button>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2">
        {PRESETS.map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAmount(a)}
            className={cn(
              'rounded-lg border py-3 text-sm font-semibold transition-colors',
              amount === a
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-foreground hover:border-primary/50',
            )}
          >
            ${a}
          </button>
        ))}
      </div>

      <label className="mt-4 block">
        <span className="sr-only">Custom amount</span>
        <div className="flex items-center gap-2 rounded-lg border border-border px-3 focus-within:border-primary">
          <span className="text-muted-foreground">$</span>
          <input
            type="number"
            min={1}
            value={amount}
            onChange={(e) => setAmount(Math.max(1, Number(e.target.value) || 1))}
            className="w-full bg-transparent py-3 text-foreground outline-none"
            aria-label="Custom donation amount in dollars"
          />
        </div>
      </label>

      <p className="mt-5 rounded-xl border border-primary/20 bg-primary/5 p-4 text-sm text-foreground">
        Your gift goes toward the production and its education program.
      </p>

      <GiveButton amount={amount} monthly={recurring} />
    </div>
  )
}
