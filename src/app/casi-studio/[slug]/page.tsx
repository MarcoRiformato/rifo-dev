import { type Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { Container } from '@/components/Container'
import { Contatti, ScreenshotCaso } from '@/components/Sections'
import { WhatsAppButton } from '@/components/WhatsApp'
import { casi, getCaso } from '@/lib/casi'
import { SITE_URL } from '@/lib/site'

export function generateStaticParams() {
  return casi.map((c) => ({ slug: c.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCaso(params.slug)
  if (!c) return {}
  return {
    title: `${c.cliente}: ${c.titolo}`,
    description: c.sintesi,
    alternates: { canonical: `/casi-studio/${c.slug}` },
  }
}

function Blocco({ titolo, paragrafi }: { titolo: string; paragrafi: string[] }) {
  return (
    <section className="mt-14">
      <h2 className="text-2xl font-bold tracking-tight text-zinc-800 dark:text-zinc-100">{titolo}</h2>
      <div className="mt-4 space-y-4 text-lg text-zinc-600 dark:text-zinc-400">
        {paragrafi.map((p) => (
          <p key={p}>{p}</p>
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
          { '@type': 'ListItem', position: 2, name: 'Risultati', item: `${SITE_URL}/#casi-studio` },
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Container className="mt-16 sm:mt-24">
        <article className="max-w-3xl">
          <p className="text-base text-zinc-500 dark:text-zinc-400">
            <Link href="/#casi-studio" className="hover:text-teal-600">
              ← Tutti i risultati
            </Link>
          </p>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-zinc-800 sm:text-5xl dark:text-zinc-100">
            {c.titolo}
          </h1>
          <p className="mt-4 text-base text-zinc-500 dark:text-zinc-400">
            {c.cliente} · {c.settore} ·{' '}
            <a href={c.sito} target="_blank" rel="noopener noreferrer" className="underline hover:text-teal-600">
              {c.sito.replace(/^https?:\/\/(www\.)?/, '')}
            </a>{' '}
            · Di Marco Riformato · Aggiornato il {aggiornato}
          </p>
          <p className="mt-6 text-xl text-zinc-700 dark:text-zinc-300">{c.sintesi}</p>

          <div className="mt-10 grid gap-6 rounded-2xl bg-zinc-50 p-6 sm:grid-cols-3 dark:bg-zinc-800/50">
            {c.numeri.map((n) => (
              <p key={n.etichetta}>
                <span className="block text-3xl font-bold text-teal-600 dark:text-teal-400">{n.valore}</span>
                <span className="mt-1 block text-sm text-zinc-600 dark:text-zinc-400">{n.etichetta}</span>
              </p>
            ))}
          </div>
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">Fonte dei numeri: {c.fonte}.</p>

          <div className="mt-10">
            <ScreenshotCaso src={c.screenshot} alt={c.screenshotAlt ?? c.cliente} />
          </div>

          <Blocco titolo="La situazione" paragrafi={c.problema} />
          <Blocco titolo="Cosa ho fatto" paragrafi={c.fatto} />
          <Blocco titolo="Com'è andata" paragrafi={c.risultato} />

          <div className="mt-14 rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/60">
            <p className="text-lg font-semibold text-zinc-800 dark:text-zinc-100">
              Vuoi capire quanto può costarti una richiesta nella tua zona?
            </p>
            <WhatsAppButton where={`caso-${c.slug}`} className="mt-4" />
          </div>
        </article>
      </Container>
      <Contatti source={`caso-${c.slug}`} />
    </>
  )
}
