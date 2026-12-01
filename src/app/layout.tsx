import { type Metadata } from 'next'
import Script from 'next/script'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { SITE_URL } from '@/lib/site'

import '@/styles/tailwind.css'

const description =
  'Porto richieste di preventivo vere a imprese di serramenti, ristrutturazioni, edilizia, cucine e bagni: campagne Google, visibilità su Google e ChatGPT, siti con preventivatore. Sai sempre quanto ti costa ogni richiesta.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s · Marco Riformato',
    default: 'Richieste di preventivo per imprese edili e serramenti · Marco Riformato',
  },
  description,
  alternates: {
    canonical: '/',
    types: { 'application/rss+xml': `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: SITE_URL,
    siteName: 'Marco Riformato',
    title: 'Ti porto richieste di preventivo vere, a un costo chiaro',
    description,
  },
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': `${SITE_URL}/#servizio`,
      name: 'Marco Riformato',
      url: SITE_URL,
      description,
      telephone: '+393885686658',
      areaServed: { '@type': 'Country', name: 'Italia' },
      address: { '@type': 'PostalAddress', addressRegion: 'Toscana', addressCountry: 'IT' },
      knowsAbout: ['Google Ads', 'SEO locale', 'Visibilità su ChatGPT e AI', 'Siti web con preventivatore', 'Lead generation per imprese edili'],
      founder: { '@id': `${SITE_URL}/#marco` },
    },
    {
      '@type': 'Person',
      '@id': `${SITE_URL}/#marco`,
      name: 'Marco Riformato',
      url: `${SITE_URL}/#chi-sono`,
      sameAs: ['https://www.linkedin.com/in/marco-riformato/'],
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#sito`,
      name: 'Marco Riformato',
      url: SITE_URL,
      inLanguage: 'it-IT',
      publisher: { '@id': `${SITE_URL}/#servizio` },
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {/* Google Analytics */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-FPQQ73NS00"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-FPQQ73NS00');
          `}
        </Script>
        
        {/* Hotjar */}
        <Script id="hotjar-tracking" strategy="afterInteractive">
          {`
            (function(h,o,t,j,a,r){
                h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
                h._hjSettings={hjid:6406521,hjsv:6};
                a=o.getElementsByTagName('head')[0];
                r=o.createElement('script');r.async=1;
                r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
                a.appendChild(r);
            })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
          `}
        </Script>
      </head>
      <body className="flex h-full bg-zinc-50 dark:bg-black">
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
