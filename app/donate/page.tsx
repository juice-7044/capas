import type { Metadata } from 'next'
import { SiteShell } from '@/components/site-shell'
import { PageHero } from '@/components/page-hero'
import { DonateWidget } from '@/components/donate-widget'
import { InstrumentAccent } from '@/components/instrument-accent'
import { Reveal } from '@/components/reveal'
import Link from 'next/link'
import { ShieldCheck, HeartHandshake, FileText, Shirt, GraduationCap } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Donate — Support the Play | Lola Louis\u2019 Creative & Performing Arts',
  description:
    'Help put The Children\u2019s Legacy back on stage. Your gift goes toward the production and its education program.',
  alternates: { canonical: '/donate' },
}

const USES = [
  {
    icon: HeartHandshake,
    title: 'Artists, paid.',
    body: 'Actors, directors, designers, and backstage crew, for work that volunteers did in 2025.',
  },
  {
    icon: Shirt,
    title: 'Costumes, sets, and effects.',
    body: 'Act I moves through centuries of history, and it needs the clothes and the staging to match.',
  },
  {
    icon: GraduationCap,
    title: 'Students in the seats.',
    body: 'Low-cost student matinees, workshops, and a free lesson guide for teachers.',
  },
]

export default function DonatePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Support the play"
        title="Put The Children’s Legacy back on stage."
        intro="We're raising $261,000 to stage Lola Louis' play in full and bring it to students. In 2025 the cast and crew volunteered. This time we want to pay them."
      />

      <section className="relative overflow-hidden bg-off-white py-20 sm:py-28">
        <InstrumentAccent
          instrument="piano"
          opacity={0.045}
          rotate={6}
          className="-right-20 bottom-8 hidden h-[32rem] w-[32rem] lg:block"
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <DonateWidget />
          </div>

          <div className="space-y-8">
            <Reveal>
              <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
                Where your gift goes
              </h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Here is what the money pays for.
              </p>
            </Reveal>

            <div className="space-y-4">
              {USES.map((u, i) => (
                <Reveal
                  key={u.title}
                  delay={i * 100}
                  className="flex gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <u.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-medium text-foreground">{u.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{u.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">If we raise less than $261,000:</span> we
              can stage a shorter version, the opening scene and Act II, for $161,000 including the
              education program. If gifts fall short of that, we&apos;ll produce Act II in a smaller
              theater, with simpler costumes and effects.
            </p>

            <p className="leading-relaxed text-muted-foreground">
              Giving $1,000 or more? See the{' '}
              <Link
                href="/partnerships"
                className="font-medium text-primary underline underline-offset-4"
              >
                sponsor levels
              </Link>
              , which are open to people and companies alike.
            </p>

            <Reveal className="flex flex-wrap items-center gap-x-6 gap-y-3 rounded-2xl border border-border bg-muted p-6 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> 501(c)(3) nonprofit
              </span>
              <span className="inline-flex items-center gap-2">
                <HeartHandshake className="h-4 w-4 text-primary" /> Tax-deductible to the extent the law allows
              </span>
              <span className="inline-flex items-center gap-2">
                <FileText className="h-4 w-4 text-primary" /> Financials on request
              </span>
            </Reveal>
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
