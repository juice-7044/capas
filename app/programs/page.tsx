import type { Metadata } from 'next'
import { SiteShell } from '@/components/site-shell'
import { PageHero } from '@/components/page-hero'
import { Classes } from '@/components/classes'
import { LeadForm } from '@/components/lead-form'
import { InstrumentAccent } from '@/components/instrument-accent'
import { Reveal } from '@/components/reveal'

export const metadata: Metadata = {
  title: 'Programs · Free Classes, When Our Studio Opens | CAPAS',
  description:
    'A preview of the free performing arts classes coming to the Northeast Bronx — piano, ballet, hip-hop, guitar, violin, and drama. Join the waitlist for opening day.',
  alternates: { canonical: '/programs' },
}

export default function ProgramsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Future programs"
        title="Free classes, when our studio opens."
        intro="We're staging The Children's Legacy first, and the studio follows. No classes are running today. Join the waitlist and we'll write to you when there's news."
      >
        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/5 px-4 py-2 text-sm font-medium text-primary">
          <span className="inline-flex h-2 w-2 rounded-full bg-primary" />
          Pre-launch · no active classes · tuition always free
        </div>
      </PageHero>

      <Classes />

      {/* Waitlist */}
      <section
        id="waitlist"
        className="relative scroll-mt-20 overflow-hidden bg-off-white py-24 sm:py-32">
        <InstrumentAccent
          instrument="guitar"
          opacity={0.05}
          rotate={-12}
          className="-left-24 top-8 hidden h-[30rem] w-[30rem] lg:block"
        />
        <div className="relative mx-auto grid max-w-5xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <p className="font-label text-[0.7rem] text-primary md:text-xs">Join the waitlist</p>
            <h2 className="mt-4 text-balance font-display text-3xl font-semibold text-foreground sm:text-4xl">
              Be first through the door.
            </h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Tell us who&apos;s enrolling and what they want to learn. When we open
              our studio, waitlist families get first pick of times &mdash; before we open
              registration to anyone else. No tuition, ever.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <LeadForm
              submitLabel="Join the waitlist"
              successTitle="You're on the list."
              successBody="We'll reach out the moment classes open. Thank you for helping us fill the room."
              fields={[
                { name: 'firstName', label: 'First name', required: true },
                { name: 'lastName', label: 'Last name' },
                { name: 'email', label: 'Email', type: 'email', required: true },
                { name: 'zip', label: 'ZIP code', placeholder: '10466' },
                {
                  name: 'student',
                  label: 'Who is this for?',
                  type: 'select',
                  required: true,
                  options: ['My child', 'Myself', 'A senior in my family', 'The whole household'],
                },
                {
                  name: 'interest',
                  label: 'Class of interest',
                  type: 'select',
                  options: ['Piano', 'Ballet', 'Hip-Hop & Tap', 'Guitar', 'Violin', 'Drama', 'Not sure yet'],
                },
                {
                  name: 'notes',
                  label: 'Anything we should know?',
                  type: 'textarea',
                  placeholder: 'Ages, experience, best times to reach you…',
                },
              ]}
              note="We use honor-system eligibility for families earning under $150,000. No paperwork, no proof — just ask."
            />
          </Reveal>
        </div>
      </section>
    </SiteShell>
  )
}
