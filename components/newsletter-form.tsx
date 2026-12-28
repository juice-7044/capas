'use client'

import Link from 'next/link'
import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Honeypot } from '@/components/honeypot'
import { SUBMIT_ERROR, submitForm } from '@/lib/submit-form'
import { TEXT_CONSENT } from '@/lib/text-consent'

type Step = 'signup' | 'texts' | 'done'

const EASE = [0.22, 1, 0.36, 1] as const

// 16px text keeps phones from zooming in when a field is tapped.
const FIELD =
  'peer w-full border-0 border-b-2 border-cream/40 bg-transparent px-0 pb-2 pt-6 font-display text-xl text-cream caret-[#e6c04a] transition-colors placeholder:text-transparent focus:border-[#e6c04a] focus:outline-none sm:text-2xl'
const FIELD_LABEL =
  'pointer-events-none absolute left-0 top-0 origin-left text-sm text-cream/90 transition-all duration-200 motion-reduce:transition-none peer-placeholder-shown:top-6 peer-placeholder-shown:font-display peer-placeholder-shown:text-xl peer-placeholder-shown:text-cream/80 peer-focus:top-0 peer-focus:font-sans peer-focus:text-sm peer-focus:text-cream/90 sm:peer-placeholder-shown:text-2xl sm:peer-focus:text-sm'
const BUTTON =
  'btn-gold rounded-full px-7 py-3.5 text-base font-semibold transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream disabled:opacity-70 motion-reduce:transition-none'

function Field({ label, ...props }: { label: string } & React.ComponentProps<'input'>) {
  return (
    <div className="relative">
      {/* The blank placeholder lets the label tell whether the field is empty. */}
      <input {...props} placeholder=" " className={FIELD} />
      <label htmlFor={props.id} className={FIELD_LABEL}>
        {label}
      </label>
    </div>
  )
}

/** Takes keyboard and screen reader users along to each new step. */
const focusOnMount = (el: HTMLElement | null) => el?.focus({ preventScroll: true })

/** Two-step newsletter sign-up: name and email are saved first, then texts are offered. */
export function NewsletterForm() {
  const reduce = useReducedMotion()
  const [step, setStep] = useState<Step>('signup')
  const [firstName, setFirstName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [texts, setTexts] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function send(formName: string, fields: Record<string, unknown>, next: Step) {
    setBusy(true)
    setError('')
    const ok = await submitForm(formName, fields)
    setBusy(false)
    if (ok) setStep(next)
    else setError(SUBMIT_ERROR)
    return ok
  }

  function signUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy || !firstName.trim() || !email.trim()) return
    const _hp = new FormData(e.currentTarget).get('_hp')
    send('Newsletter', { firstName: firstName.trim(), email: email.trim(), _hp }, 'texts')
  }

  async function optIn(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const digits = phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
    if (!/^[2-9]\d{9}$/.test(digits)) {
      setError('Enter a 10-digit US mobile number, such as 718 555 0123.')
      return
    }
    const _hp = new FormData(e.currentTarget).get('_hp')
    const ok = await send(
      'Text message opt-in',
      { firstName: firstName.trim(), email: email.trim(), phone: `+1${digits}`, textConsent: 'yes', _hp },
      'done',
    )
    if (ok) setTexts(true)
  }

  function skip() {
    setError('')
    setStep('done')
  }

  const name = firstName.trim()
  const panel = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0, transition: { duration: reduce ? 0.15 : 0.45, ease: EASE } },
    exit: reduce
      ? { opacity: 0, transition: { duration: 0.1 } }
      : { opacity: 0, y: -20, transition: { duration: 0.2, ease: 'easeIn' as const } },
  }
  const title =
    'text-balance font-display text-3xl font-semibold leading-tight text-cream focus:outline-none sm:text-4xl'
  const alert = error && (
    <p role="alert" className="text-base text-cream">
      {error}
    </p>
  )

  return (
    <div className="min-h-[23rem] sm:min-h-[19rem]">
      <AnimatePresence mode="wait" initial={false}>
        {step === 'signup' && (
          <motion.form key="signup" {...panel} onSubmit={signUp} className="space-y-7">
            <Honeypot />
            <h2 className={title}>What should we call you?</h2>
            <div className="grid gap-7 sm:grid-cols-2">
              <Field
                id="nl-first"
                label="First name"
                required
                autoComplete="given-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />
              <Field
                id="nl-email"
                label="Email address"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            {alert}
            <button type="submit" disabled={busy} className={BUTTON}>
              {busy ? 'Signing you up\u2026' : 'Sign me up'}
            </button>
          </motion.form>
        )}

        {step === 'texts' && (
          <motion.form key="texts" {...panel} onSubmit={optIn} noValidate className="space-y-6">
            <Honeypot />
            <div>
              <h2 ref={focusOnMount} tabIndex={-1} className={title}>
                You&rsquo;re on the list, {name}. <br />
                Want texts too?
              </h2>
              <p className="mt-3 text-base text-cream/90">
                Add your mobile number, or skip this. Your newsletter is set either way.
              </p>
            </div>
            <div className="sm:max-w-sm">
              <Field
                id="nl-phone"
                label="Mobile number"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                aria-describedby="nl-consent"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            {alert}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <button type="submit" disabled={busy} className={BUTTON}>
                {busy ? 'Saving\u2026' : 'Text me too'}
              </button>
              <button
                type="button"
                onClick={skip}
                disabled={busy}
                className="py-3 text-base text-cream underline decoration-cream/50 underline-offset-4 hover:decoration-cream"
              >
                No thanks, just email
              </button>
            </div>
            <p id="nl-consent" className="max-w-xl text-sm leading-relaxed text-cream/90">
              {TEXT_CONSENT}{' '}
              <Link href="/privacy" className="underline underline-offset-2">
                Privacy
              </Link>{' '}
              and{' '}
              <Link href="/terms" className="underline underline-offset-2">
                terms
              </Link>
              .
            </p>
          </motion.form>
        )}

        {step === 'done' && (
          <motion.div key="done" {...panel}>
            <h2 ref={focusOnMount} tabIndex={-1} className={title}>
              {texts ? `See you in the front row, ${name}.` : `All set, ${name}.`}
            </h2>
            <p className="mt-3 max-w-md text-base leading-relaxed text-cream/90">
              {texts
                ? 'You\u2019re signed up for our newsletter and texts. We\u2019ll only write when it matters.'
                : 'You\u2019re signed up for our newsletter. We\u2019ll only write when it matters.'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
