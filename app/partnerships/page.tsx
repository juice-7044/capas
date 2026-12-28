import type { Metadata } from 'next'
import { SiteShell } from '@/components/site-shell'
import { PageHero } from '@/components/page-hero'
import { Sponsorships } from '@/components/sponsorships'
import { LeadForm } from '@/components/lead-form'
import { Reveal } from '@/components/reveal'
import { SPONSOR_LEVELS } from '@/lib/sponsor-levels'

export const metadata: Metadata = {
  title: 'Sponsor The Children\u2019s Legacy | Lola Louis\u2019 Creative & Performing Arts',
  description:
    'Help stage Lola Louis\u2019 play in full. Five sponsor levels, from $1,000 to $50,000, open to people and companies.',
  alternates: { canonical: '/partnerships' },
}

export default function PartnershipsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Partnerships"
        title="Help stage The Children’s Legacy."
        intro="Lola Louis' play returned to the stage in July 2025 with a volunteer cast. Sponsors will help us stage all of it, pay the artists, and bring students to see it. Levels start at $1,000 and are open to people and companies."
      />

      <Sponsorships showIntro={false} />

      <section id="inquire" className="scroll-mt-20 bg-off-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="font-label text-[0.7rem] text-primary md:text-xs">Start the conversation</p>
            <h2 className="mt-5 font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Book a twelve-minute call.
            </h2>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Tell us a little about you or your company and what you care about. We&apos;ll send our
              pitch deck and find a time to talk.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                Credit in the program and materials
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                Tickets for your guests or team
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                A report after the run on what the gifts paid for
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120} className="rounded-2xl border border-border bg-card p-6 sm:p-8">
            <LeadForm
              formName="partnership-inquiry"
              submitLabel="Request the pitch deck"
              successBody="Our partnerships lead will reach out within two business days with the deck and a few times to talk."
              fields={[
                { name: 'company', label: 'Company (if any)', type: 'text' },
                { name: 'name', label: 'Your name', type: 'text', required: true },
                { name: 'email', label: 'Email', type: 'email', required: true },
                {
                  name: 'tier',
                  label: 'Level of interest',
                  type: 'select',
                  options: [
                    ...SPONSOR_LEVELS.map((l) => `${l.name} (${l.price})`),
                    'Not sure yet',
                  ],
                },
                {
                  name: 'message',
                  label: 'What do you care about?',
                  type: 'textarea',
                },
              ]}
            />
          </Reveal>
        </div>
      </section>
    </SiteShell>
  )
}
