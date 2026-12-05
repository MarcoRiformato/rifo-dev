import { type Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { Casi, Esclusiva, Faq, h2, panel } from '@/components/Sections'
import { WhatsAppButton } from '@/components/WhatsApp'
import { getLanding, landings } from '@/lib/landing'
import { SITE_URL, WHATSAPP_DISPLAY } from '@/lib/site'

export const dynamicParams = false

export function generateStaticParams() {
  return landings.map((l) => ({ landing: l.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { landing: string }
}): Metadata {
  const l = getLanding(params.landing)
  if (!l) return {}
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/${l.slug}` },
  }
}

function Check() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      className="mt-1 h-5 w-5 flex-none text-lime-300"
    >
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  )
}

export default function LandingPage({
  params,
}: {
  params: { landing: string }
}) {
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
      audience: {
        '@type': 'BusinessAudience',
        name: `Imprese di ${l.attivita.toLowerCase()}`,
      },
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero: ad promise + form above the fold */}
      <Container id="hero" className="pt-12 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_26rem] lg:items-start">
          <div>
            <h1 className="text-[2.4rem] leading-[1.08] font-semibold tracking-tight text-white sm:text-6xl">
              {l.titolo}
            </h1>
            <p className="mt-6 text-lg text-zinc-400 sm:text-xl">
              {l.sottotitolo}
            </p>
            {/* phones: the form sits below the fold, so the CTA jumps to it */}
            <a
              href="#modulo"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-lime-300 px-5 py-3 text-base font-semibold text-black lg:hidden"
            >
              Voglio la stima per la mia zona
            </a>
            <ul className="mt-8 space-y-3">
              {l.benefici.map((b) => (
                <li key={b} className="flex gap-3 text-base text-zinc-200">
                  <Check />
                  {b}
                </li>
              ))}
            </ul>
            <p className="mt-8 border-l-2 border-lime-300 pl-4 text-base text-zinc-300">
              Per un&apos;impresa di ristrutturazioni vicino a Saronno:{' '}
              <strong>344 contatti da Google</strong>, già{' '}
              <strong>3 lavori chiusi per 19.500 €</strong>.{' '}
              <Link
                href="/casi-studio/ristrutturazioni-saronno"
                className="text-lime-300 underline-offset-4 hover:underline"
              >
                Leggi il caso
              </Link>
            </p>
          </div>

          <div
            id="modulo"
            data-nascondi-adesivo
            className="relative scroll-mt-24 rounded-2xl border border-white/10 bg-zinc-900/90 p-6 shadow-2xl shadow-black/50 sm:p-8"
          >
            <h2 className="text-xl font-semibold text-white">
              Scopri quante richieste puoi avere nella tua zona
            </h2>
            <p className="mt-2 mb-6 text-sm text-zinc-400">
              Lasciami il numero: ti richiamo io e in 20 minuti ti dico quante
              richieste aspettarti e quanto costerebbe ognuna. Senza impegno.
            </p>
            <ContactForm
              source={source}
              attivita={l.attivita}
              submitLabel="Voglio la stima per la mia zona"
            />
            <p className="mt-4 text-xs text-zinc-500">
              Il tuo numero serve solo per richiamarti. Preferisci scrivere?
              WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </div>
        </div>
      </Container>

      {/* What happens next */}
      <Container id="cosa-succede" className="mt-20 sm:mt-24">
        <h2 className={h2}>Cosa succede dopo</h2>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_22rem] lg:items-center">
          <ol className="grid gap-8 sm:grid-cols-3">
            {[
              [
                'Ti richiamo',
                'Mi dici che lavori vuoi fare di più e in quali paesi.',
              ],
              [
                'Ti do i numeri',
                'Quante richieste aspettarti nella tua zona e quanto può costare ognuna.',
              ],
              [
                'Partiamo in piccolo',
                'Se i numeri tornano, un test con budget limitato. Se non rende, lo vediamo subito.',
              ],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="font-mono text-sm text-lime-300">
                  0{i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-white">{t}</h3>
                <p className="mt-2 text-base text-zinc-400">{d}</p>
              </li>
            ))}
          </ol>
          <figure className="rounded-2xl border border-white/10 bg-zinc-900 p-5 font-mono text-zinc-100 shadow-2xl shadow-black/50">
            <figcaption className="text-xs text-zinc-500">
              esempio · come ti arriva una richiesta
            </figcaption>
            <p className="mt-3 flex items-center gap-2 font-sans text-sm font-semibold">
              <span className="h-2 w-2 rounded-full bg-lime-300" />
              Nuova richiesta di preventivo
            </p>
            <dl className="mt-3 space-y-1.5 text-sm">
              <div className="flex gap-2">
                <dt className="text-zinc-400">Lavoro:</dt>
                <dd>{l.esempio.lavoro}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-zinc-400">Zona:</dt>
                <dd>{l.esempio.zona}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-zinc-400">Note:</dt>
                <dd>{l.esempio.dettagli}</dd>
              </div>
              <div className="flex gap-2">
                <dt className="text-zinc-400">Telefono:</dt>
                <dd>3xx xxx xxxx</dd>
              </div>
            </dl>
          </figure>
        </div>
      </Container>

      {/* Problems */}
      <Container id="problemi" className="mt-20 sm:mt-24">
        <div className="max-w-3xl">
          <h2 className={h2}>
            Perché oggi i preventivi li prende qualcun altro
          </h2>
          <ul className="mt-8 space-y-3">
            {l.problemi.map((p) => (
              <li
                key={p}
                className={`flex gap-4 p-4 text-base text-zinc-200 sm:text-lg ${panel}`}
              >
                <span
                  aria-hidden="true"
                  className="mt-2.5 h-2 w-2 flex-none rounded-full bg-amber-400 shadow-[0_0_12px] shadow-amber-400/60"
                />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Solution */}
      <Container id="soluzioni" className="mt-20 sm:mt-24">
        <h2 className={h2}>Cosa faccio per la tua impresa</h2>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {l.soluzioni.map((s) => (
            <div key={s.titolo} className={`p-5 sm:p-6 ${panel}`}>
              <h3 className="text-xl font-semibold text-white">{s.titolo}</h3>
              <p className="mt-3 text-base text-zinc-400">{s.testo}</p>
            </div>
          ))}
        </div>
        <WhatsAppButton where={`${source}-soluzioni`} className="mt-10">
          Chiedimi la stima su WhatsApp
        </WhatsAppButton>
      </Container>

      <Casi
        intro="Imprese vere di settori vicini al tuo, con i numeri presi dai loro dati."
        prenota="#modulo"
      />
      <Esclusiva />
      <Faq items={l.faq} />

      {/* Closing: recap value + last CTA */}
      <Container id="chiusura" className="mt-20 sm:mt-24">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-[#0b0c0f] px-6 py-14 text-center sm:px-12">
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Scopri quante richieste puoi avere
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-zinc-400">
            {l.chiusura}
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <WhatsAppButton where={`${source}-chiusura`} />
          </div>
        </div>
      </Container>
    </>
  )
}
