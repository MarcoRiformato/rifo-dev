import { type Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { Casi, Esclusiva, Faq } from '@/components/Sections'
import { WhatsAppButton } from '@/components/WhatsApp'
import { getLanding, landings } from '@/lib/landing'
import { SITE_URL, WHATSAPP_DISPLAY } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return landings.map((l) => ({ landing: l.slug }))
}

export function generateMetadata({ params }: { params: { landing: string } }): Metadata {
  const l = getLanding(params.landing)
  if (!l) return {}
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/${l.slug}` },
  }
}

const h2 = 'text-3xl font-bold tracking-tight text-zinc-800 sm:text-4xl dark:text-zinc-100'

function Check() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-teal-500">
      <path fillRule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" clipRule="evenodd" />
    </svg>
  )
}

export default function LandingPage({ params }: { params: { landing: string } }) {
  const l = getLanding(params.landing)
  if (!l) notFound()
  const source = `landing-${l.slug}`

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: l.metaTitle,
      description: l.metaDescription,
      url: `${SITE_URL}/${l.slug}`,
      serviceType: 'Richieste di preventivo da Google',
      audience: { '@type': 'BusinessAudience', name: `Imprese di ${l.attivita.toLowerCase()}` },
      areaServed: { '@type': 'Country', name: 'Italia' },
      provider: { '@id': `${SITE_URL}/#servizio` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: l.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero: ad promise + form above the fold */}
      <Container className="mt-9">
        <div className="grid gap-12 lg:grid-cols-[1fr_26rem] lg:items-start">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
              {l.titolo}
            </h1>
            <p className="mt-6 text-lg text-zinc-600 sm:text-xl dark:text-zinc-400">{l.sottotitolo}</p>
            {/* phones: the form sits below the fold, so the CTA jumps to it */}
            <a
              href="#modulo"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-zinc-900 px-5 py-3 text-base font-semibold text-white lg:hidden dark:bg-teal-600"
            >
              Voglio la stima per la mia zona
            </a>
            <ul className="mt-8 space-y-3">
              {l.benefici.map((b) => (
                <li key={b} className="flex gap-3 text-base text-zinc-700 dark:text-zinc-300">
                  <Check />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l-2 border-teal-500 pl-4 text-base text-zinc-700 dark:text-zinc-300">
              Per un&apos;impresa di ristrutturazioni vicino a Saronno:{' '}
              <strong>115 richieste in sei mesi</strong>, già <strong>3 lavori chiusi</strong>.{' '}
              <Link href="/casi-studio/ristrutturazioni-saronno" className="text-teal-600 underline-offset-4 hover:underline dark:text-teal-400">
                Leggi il caso
              </Link>
            </p>
          </div>

          <div id="modulo" className="relative scroll-mt-24 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-800/5 sm:p-8 dark:border-zinc-700/60 dark:bg-zinc-900">
            <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
              Scopri quante richieste puoi avere nella tua zona
            </h2>
            <p className="mt-2 mb-6 text-sm text-zinc-600 dark:text-zinc-400">
              Lasciami il numero: ti richiamo io e in 20 minuti ti dico quante richieste aspettarti e
              quanto costerebbe ognuna. Senza impegno.
            </p>
            <ContactForm source={source} attivita={l.attivita} submitLabel="Voglio la stima per la mia zona" />
            <p className="mt-4 text-xs text-zinc-500 dark:text-zinc-400">
              Il tuo numero serve solo per richiamarti. Preferisci scrivere? WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </div>
        </div>
      </Container>

      {/* What happens next */}
      <Container className="mt-24 sm:mt-32">
        <h2 className={h2}>Cosa succede dopo</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-center">
          <ol className="grid gap-8 sm:grid-cols-3">
            {[
              ['Ti richiamo', 'Mi dici che lavori vuoi fare di più e in quali paesi.'],
              ['Ti do i numeri', 'Quante richieste aspettarti nella tua zona e quanto può costare ognuna.'],
              ['Partiamo in piccolo', 'Se i numeri tornano, un test con budget limitato. Se non rende, lo vediamo subito.'],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 text-lg font-bold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">{t}</h3>
                <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">{d}</p>
              </li>
            ))}
          </ol>
          <figure className="rounded-2xl bg-zinc-900 p-5 text-zinc-100 shadow-xl dark:bg-zinc-800">
            <figcaption className="text-xs text-zinc-400">Esempio di come ti arriva una richiesta</figcaption>
            <p className="mt-3 text-sm font-semibold">Nuova richiesta di preventivo</p>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex gap-2"><dt className="text-zinc-400">Lavoro:</dt><dd>{l.esempio.lavoro}</dd></div>
              <div className="flex gap-2"><dt className="text-zinc-400">Zona:</dt><dd>{l.esempio.zona}</dd></div>
              <div className="flex gap-2"><dt className="text-zinc-400">Note:</dt><dd>{l.esempio.dettagli}</dd></div>
              <div className="flex gap-2"><dt className="text-zinc-400">Telefono:</dt><dd>3xx xxx xxxx</dd></div>
            </dl>
          </figure>
        </div>
      </Container>

      {/* Problems */}
      <Container className="mt-24 sm:mt-32">
        <div className="max-w-3xl">
          <h2 className={h2}>Perché oggi i preventivi li prende qualcun altro</h2>
          <ul className="mt-8 space-y-4">
            {l.problemi.map((p) => (
              <li key={p} className="flex gap-3 text-lg text-zinc-700 dark:text-zinc-300">
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 flex-none rounded-full bg-teal-500" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Solution */}
      <Container className="mt-24 sm:mt-32">
        <h2 className={h2}>Cosa faccio per la tua impresa</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {l.soluzioni.map((s) => (
            <div key={s.titolo} className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/60">
              <h3 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">{s.titolo}</h3>
              <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">{s.testo}</p>
            </div>
          ))}
        </div>
        <WhatsAppButton where={`${source}-soluzioni`} className="mt-10">
          Chiedimi la stima su WhatsApp
        </WhatsAppButton>
      </Container>

      <Casi intro="Imprese vere di settori vicini al tuo, con i numeri presi dai loro dati." />
      <Esclusiva />
      <Faq items={l.faq} />

      {/* Closing: recap value + last CTA */}
      <Container className="mt-24 sm:mt-32">
        <div className="rounded-3xl bg-zinc-900 px-6 py-12 text-center sm:px-12 dark:bg-zinc-800">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Scopri quante richieste puoi avere
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-300">{l.chiusura}</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton where={`${source}-chiusura`} />
            <a href="#modulo" className="text-base font-semibold text-white underline-offset-4 hover:underline">
              Oppure lascia il numero
            </a>
          </div>
        </div>
      </Container>
    </>
  )
}
