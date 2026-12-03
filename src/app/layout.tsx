import { type Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import Script from 'next/script'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import { SITE_URL } from '@/lib/site'

import '@/styles/tailwind.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})
const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jet',
  display: 'swap',
})

const description =
  'Porto richieste di preventivo vere a imprese di serramenti, ristrutturazioni, edilizia, cucine e bagni: campagne Google, visibilità su Google e ChatGPT, siti con preventivatore. Sai sempre quanto ti costa ogni richiesta.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s · Marco Riformato',
    default:
      'Richieste di preventivo per imprese edili e serramenti · Marco Riformato',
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
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Toscana',
        addressCountry: 'IT',
      },
      knowsAbout: [
        'Google Ads',
        'SEO locale',
        'Visibilità su ChatGPT e AI',
        'Siti web con preventivatore',
        'Lead generation per imprese edili',
      ],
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
    <html
      lang="it"
      className={`dark h-full antialiased scheme-dark ${inter.variable} ${mono.variable}`}
    >
      <head>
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

        {/* Google Tag Manager: GA4 stays on gtag above, GTM is for extra tags (Ads, Meta) */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5J3QWFC3');`}
        </Script>

        {/* Microsoft Clarity */}
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "znf2f7esct");`}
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
      <body className="flex h-full bg-[#07080a] font-sans text-zinc-300">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5J3QWFC3"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
