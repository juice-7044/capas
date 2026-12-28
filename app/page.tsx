import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { PlayIntro } from '@/components/play-intro'
import { Mission } from '@/components/mission'
import { Impact } from '@/components/impact'
import { Roadmap } from '@/components/roadmap'
import { Classes } from '@/components/classes'
import { Sponsorships } from '@/components/sponsorships'
import { Community } from '@/components/community'
import { SiteFooter } from '@/components/site-footer'
import { SmoothScroll } from '@/components/smooth-scroll'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <SmoothScroll />
      <SiteHeader />
      <main>
        <Hero />
        <PlayIntro />
        <Impact />
        <Roadmap />
        <Sponsorships />
        <Community />
        <Mission />
        <Classes />
      </main>
      <SiteFooter />
    </div>
  )
}
