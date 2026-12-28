import type { Metadata } from 'next'
import { LEGACY_SITE_URL } from '@/lib/site'
import type { ReactNode } from 'react'
import { Cinzel } from 'next/font/google'
import { LegacyNav } from '@/components/legacy/legacy-nav'
import { LegacyFooter } from '@/components/legacy/legacy-footer'

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel',
})

const SHARE_TITLE = "The Children's Legacy \u2014 A Lola Louis Production"
const SHARE_DESCRIPTION = "The Children's Legacy, a play by Lola Louis. Help us stage it in full."
const SHARE_IMAGE = '/images/legacy/tcl-keyart-share.jpg'

export const metadata: Metadata = {
  title: {
    default: SHARE_TITLE,
    template: "%s \u2014 The Children's Legacy",
  },
  description: SHARE_DESCRIPTION,
  openGraph: {
    type: 'website',
    url: LEGACY_SITE_URL,
    siteName: "The Children's Legacy",
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [SHARE_IMAGE],
  },
}

export default function LegacyLayout({ children }: { children: ReactNode }) {
  return (
    <div className={`${cinzel.variable} min-h-screen bg-[#140a26] font-sans text-[#f5f0e8]`}>
      <LegacyNav />
      <main>{children}</main>
      <LegacyFooter />
    </div>
  )
}
