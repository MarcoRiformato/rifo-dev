import { type Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { type IconType } from 'react-icons'
import {
  LuBrain,
  LuChartColumn,
  LuTrendingUp,
  LuTriangleAlert,
  LuWrench,
} from 'react-icons/lu'

import { Container } from '@/components/Container'
import {
  CartelloEsclusiva,
  Contatti,
  Cta,
  DettagliInChiamata,
  Icona,
  num,
  ScreenshotCaso,
} from '@/components/Sections'
import { casi, getCaso } from '@/lib/casi'
import { SITE_URL } from '@/lib/site'

export function generateStaticParams() {
  return casi.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const c = getCaso(params.slug)
  if (!c) return {}
  return {
    title: `${c.cliente}: ${c.titolo}`,
    description: c.sintesi,
    alternates: { canonical: `/casi-studio/${c.slug}` },
  }
}

// **bold** and _italic_ inside case texts (see casi.ts).
function ricco(t: string) {
  return t.split(/(\*\*[^*]+\*\*|_[^_]+_)/).map((x, n) =>
    x.startsWith('**') ? (
      <strong key={n} className="font-semibold text-white">
        {x.slice(2, -2)}
      </strong>
    ) : x.startsWith('_') && x.endsWith('_') && x.length > 2 ? (
      <em key={n} className="text-zinc-300">
        {x.slice(1, -1)}
      </em>
    ) : (
      x
    ),
  )
}

function Blocco({
  icona,
  tono,
  titolo,
  paragrafi,
}: {
  icona: IconType
  tono?: 'amber'
  titolo: string
  paragrafi: string[]
}) {
  return (
    <section className="mt-10">
      <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-white">
        <Icona icon={icona} tono={tono} />
        {titolo}
      </h2>
      <div className="mt-4 space-y-4 text-lg text-zinc-400">
        {paragrafi.map((p) => (
          <p key={p}>{ricco(p)}</p>
        ))}
      </div>
    </section>
  )
}

export default function CasoStudio({ params }: { params: { slug: string } }) {
  const c = getCaso(params.slug)
  if (!c) notFound()

  const url = `${SITE_URL}/casi-studio/${c.slug}`
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: c.titolo,
        description: c.sintesi,
        url,
        inLanguage: 'it-IT',
        dateModified: c.aggiornato,
        author: { '@id': `${SITE_URL}/#marco` },
        publisher: { '@id': `${SITE_URL}/#servizio` },
        about: { '@type': 'Organization', name: c.cliente, url: c.sito },
        ...(c.screenshot && { image: `${SITE_URL}${c.screenshot}` }),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Risultati',
            item: `${SITE_URL}/#casi-studio`,
          },
          { '@type': 'ListItem', position: 3, name: c.cliente, item: url },
        ],
      },
    ],
  }
  const aggiornato = new Date(c.aggiornato).toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container className="mt-10 sm:mt-14">
        <article className="max-w-3xl">
          <p className="text-base text-zinc-500">
            <Link href="/#casi-studio" className="hover:text-lime-300">
              ← Tutti i risultati
            </Link>
          </p>
          {c.esclusiva && <CartelloEsclusiva className="mt-6" />}
          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            {c.titolo}
          </h1>
          <p className="mt-4 font-mono text-sm text-zinc-500">
            {c.cliente} · {c.settore} ·{' '}
            <a
              href={c.sito}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-lime-300"
            >
              {c.sito.replace(/^https?:\/\/(www\.)?/, '')}
            </a>{' '}
            · Di Marco Riformato · Aggiornato il {aggiornato}
          </p>
          <p className="mt-6 text-xl text-zinc-300">{c.sintesi}</p>

          <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
            {c.numeri.map((n) => (
              <p key={n.etichetta} className="bg-[#0d0e11] p-5">
                <span className={`block text-3xl ${num}`}>{n.valore}</span>
                <span className="mt-1 block text-sm text-zinc-400">
                  {n.etichetta}
                </span>
              </p>
            ))}
          </div>
          <p className="mt-3 font-mono text-xs text-zinc-500">
            Fonte dei numeri: {c.fonte}.
          </p>
          <DettagliInChiamata className="mt-1" />

          <div className="mt-10">
            <ScreenshotCaso
              src={c.screenshot}
              alt={c.screenshotAlt ?? c.cliente}
            />
          </div>

          <Blocco
            icona={LuTriangleAlert}
            tono="amber"
            titolo="La situazione"
            paragrafi={c.problema}
          />
          <Blocco icona={LuWrench} titolo="Cosa ho fatto" paragrafi={c.fatto} />
          {c.approfondimento && (
            <Link
              href={c.approfondimento.href}
              className="group mt-8 flex gap-5 rounded-2xl border border-lime-300/30 bg-lime-300/[0.06] p-6 transition hover:border-lime-300/60 sm:p-8"
            >
              <Icona icon={LuBrain} />
              <div>
                <p className="text-xl font-semibold text-white">
                  {c.approfondimento.titolo}
                </p>
                <p className="mt-2 text-base text-zinc-300">
                  {c.approfondimento.testo}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-lime-300 group-hover:underline">
                  {c.approfondimento.cta}
                </span>
              </div>
            </Link>
          )}
          <Blocco
            icona={LuTrendingUp}
            titolo="Com'è andata"
            paragrafi={c.risultato}
          />

          {c.schermate && (
            <section className="mt-10">
              <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-white">
                <Icona icon={LuChartColumn} />
                Dalle dashboard
              </h2>
              <div className="mt-5 space-y-8">
                {c.schermate.map((sc) => (
                  <figure key={sc.src}>
                    <dl className="mb-3 grid grid-cols-3 gap-3">
                      {sc.numeri.map((n) => (
                        <div key={n.etichetta}>
                          <dt className="sr-only">{n.etichetta}</dt>
                          <dd className="text-2xl font-semibold tracking-tight text-lime-300 sm:text-4xl">
                            {n.valore}
                          </dd>
                          <dd className="mt-1 text-xs text-zinc-400 sm:text-sm">
                            {n.etichetta}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <Image
                      src={sc.src}
                      alt={sc.alt}
                      width={1600}
                      height={900}
                      sizes="(min-width: 1024px) 48rem, 100vw"
                      className="h-auto w-full rounded-xl border border-white/10"
                    />
                    <figcaption className="mt-2 text-xs text-zinc-500">
                      {sc.didascalia}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <div className="mt-10 rounded-2xl border border-lime-300/30 bg-lime-300/[0.06] p-5 sm:p-6">
            <p className="text-xl font-semibold text-white">
              Vuoi risultati così nella tua zona?
            </p>
            <p className="mt-1 text-base text-zinc-300">
              In una chiamata di 20 minuti ti dico{' '}
              <strong className="text-white">
                quante richieste aspettarti e a che costo
              </strong>
              .
            </p>
            <Cta
              where={`caso-${c.slug}`}
              testo="Chiedimi la stima"
              className="mt-5"
            />
          </div>
        </article>
      </Container>
      <Contatti source={`caso-${c.slug}`} />
    </>
  )
}
