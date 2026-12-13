import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import './globals.css'
import { SessionProvider } from 'next-auth/react'
import { ToastProvider } from '@/components/ToastProvider'
import { ConfirmDialogProvider } from '@/components/ConfirmDialogProvider'
import { DEFAULT_GEO_AEO_META, SITE_NAME, SITE_URL } from '@/lib/seo'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

const GA_ID = process.env.NEXT_PUBLIC_GA_ID

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#030712' },
  ],
}

export const metadata: Metadata = {
  title: {
    default: 'Booked — An AI Sales Agent You Pay Only for Verified Results',
    template: '%s | Booked',
  },
  description:
    'Autonomous AI sales agent governed by Stripe Billing: pay $0/seat and only for verified outcomes ($0.05/lead, $2/positive reply, $25/calendar-verified meeting).',
  applicationName: SITE_NAME,
  category: 'BusinessApplication',
  keywords: [
    'outcome-based ai agent',
    'stripe billing meters',
    'agentic commerce',
    'ai sales agent',
    'verified meeting billing',
    'stripe credit grants',
    'stripe entitlements',
  ],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: 'Booked — An AI Sales Agent You Pay Only for Verified Results',
    description:
      'Every AI action metered, capped, and invoiced by Stripe Billing: graduated outcome meters, prepaid credit grants, entitlements, adaptive pricing & closed-loop deal links.',
    images: [
      {
        url: '/screenshots/01-booked-command-center.png',
        width: 1480,
        height: 1060,
        alt: 'Booked — Autonomous Outcome-Based AI Sales Agent on Stripe Billing',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Booked — An AI Sales Agent You Pay Only for Verified Results',
    description:
      'Pay $0/seat — pay strictly for verified sales outcomes governed by 18 live Stripe APIs.',
    images: ['/screenshots/01-booked-command-center.png'],
  },
  other: {
    ...DEFAULT_GEO_AEO_META,
  },
}

const GLOBAL_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: SITE_NAME,
  url: SITE_URL,
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Booked is an autonomous AI sales agent that prospects leads, writes personalised emails, handles objections, books calendar-verified meetings, and closes deals — billed strictly per verified outcome via Stripe Billing.',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    description: '$0/seat base — pay only per researched lead ($0.05), positive reply ($2), or verified meeting ($25).',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme');var dark=t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches);if(dark)document.documentElement.classList.add('dark');}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(GLOBAL_JSON_LD) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script id="ga-init" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}</Script>
          </>
        )}
        <SessionProvider>
          <ToastProvider>
            <ConfirmDialogProvider>{children}</ConfirmDialogProvider>
          </ToastProvider>
        </SessionProvider>
      </body>
    </html>
  )
}
