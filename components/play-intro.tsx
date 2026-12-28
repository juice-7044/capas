import { Reveal } from '@/components/reveal'
import { LEGACY_SITE_URL } from '@/lib/site'

export function PlayIntro() {
  return (
    <section id="play" className="relative scroll-mt-24 bg-off-white py-28 sm:py-36">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="font-label text-[0.7rem] text-primary md:text-xs">The play</p>
          <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-foreground sm:text-5xl">
            A lost child. A griot. A walk through history.
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              Shakira is a troubled teenager who feels cut off from her roots. In a dream she meets
              the Griot, a West African storyteller, who leads her through African civilizations,
              the slave trade, and the struggle for freedom. Then the story comes home to teenagers
              facing detention, pregnancy, drugs, and violence, and finding strength in the people
              who came before them.
            </p>
            <p>
              Lola Louis, our founder, wrote the play, and it was first produced in 1990. It has
              since been presented at the Apollo, at the United Nations, and in New York City public
              schools.
            </p>
          </div>
          <a
            href={`${LEGACY_SITE_URL}/playbill`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block font-semibold text-primary underline-offset-4 hover:underline"
          >
            See the 2025 production &rarr;
          </a>
        </Reveal>
      </div>
    </section>
  )
}
