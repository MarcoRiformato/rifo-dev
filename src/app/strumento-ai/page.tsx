import { type Metadata } from 'next'
import Link from 'next/link'
import { LuCircleCheck, LuPencilLine, LuSparkles } from 'react-icons/lu'

import { Container } from '@/components/Container'
import { FunzioniInSequenza } from '@/components/FunzioniInSequenza'
import {
  Contatti,
  h2,
  Icona,
  lead,
  num,
  panel,
  sezione,
} from '@/components/Sections'
import {
  CtaStrumento,
  ProgettiPilota,
  SchermataStrumento,
  SettoriStrumento,
  settori,
} from '@/components/StrumentoAI'
import { SITE_URL } from '@/lib/site'

const titolo =
  'Strumento AI che prevede gli incassi e ti dice quando conviene aprire'
const descrizione =
  'Uno strumento di intelligenza artificiale per ristoranti, strutture ricettive, noleggi e negozi: prevede l’incasso del mese giorno per giorno, dice quali giorni coprono i costi e quando restare chiusi, cosa vende e a che ore. Nato nell’azienda agricola Fattoria Bonaparte, all’Elba.'

export const metadata: Metadata = {
  title: titolo,
  description: descrizione,
  alternates: { canonical: '/strumento-ai' },
}

const iconePassi = [LuPencilLine, LuSparkles, LuCircleCheck]
const passi = [
  [
    'Scrivi l’incasso della sera',
    'Il totale e il tempo che ha fatto. Basta questo, dal telefono.',
  ],
  [
    'Lui simula il resto del mese',
    'Ogni volta prova 6.000 mesi possibili, con meteo, turisti e giorno della settimana, e ne tira fuori la stima e la fascia probabile.',
  ],
  [
    'Tu decidi',
    'Se aprire, quanti mettere in turno, cosa spingere in sala e quando fare pubblicità.',
  ],
]

export default function StrumentoAI() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: titolo,
    description: descrizione,
    url: `${SITE_URL}/strumento-ai`,
    serviceType:
      'Strumento di intelligenza artificiale per prevedere gli incassi',
    areaServed: { '@type': 'Country', name: 'Italia' },
    provider: { '@id': `${SITE_URL}/#servizio` },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Container id="hero" className="overflow-x-clip pt-10 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
              Sai già stasera{' '}
              <span className="text-lime-300">quanto incasserai domani.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-zinc-400 sm:text-xl">
              È uno strumento di intelligenza artificiale per chi vive di{' '}
              <em>giorni pieni e giorni vuoti</em>. L’ho costruito per
              un’azienda agricola all’Elba: ogni sera gli dai l’incasso e lui
              ricalcola il mese, ti dice{' '}
              <strong className="text-white">
                quali giorni coprono i costi
              </strong>
              ,{' '}
              <strong className="text-white">
                quando conviene restare chiusi
              </strong>
              , cosa vende e a che ore.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {settori.map(([I, t]) => (
                <li
                  key={t}
                  className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-zinc-200"
                >
                  <I aria-hidden="true" className="h-4 w-4 text-lime-300" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <CtaStrumento where="strumento-ai-hero" />
            </div>
          </div>
          <SchermataStrumento />
        </div>
      </Container>

      <Container className={sezione} id="cosa-fa">
        <h2 className={`${h2} max-w-3xl`}>Cosa fa, una cosa alla volta</h2>
        <p className={`${lead} max-w-2xl`}>
          Otto funzioni, ognuna con un esempio pratico.{' '}
          <em>Non è un foglio di calcolo</em>: guarda fuori, impara dai tuoi
          incassi e ti dice ogni giorno quanto si fida delle sue previsioni.
        </p>
        <FunzioniInSequenza />
      </Container>

      <Container id="come-funziona" className={sezione}>
        <h2 className={h2}>Come funziona</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {passi.map(([t, d], i) => (
            <li key={t} className={`p-5 ${panel}`}>
              <div className="flex items-center justify-between">
                <Icona icon={iconePassi[i]} />
                <span className="font-mono text-sm text-zinc-500">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-xl font-semibold text-white">{t}</h3>
              <p className="mt-2 text-base text-zinc-400">{d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-base text-zinc-300">
          A te restano{' '}
          <strong className="text-white">dieci secondi a sera</strong>. Il resto
          lo fa lui.{' '}
          <Link
            href="/contatti"
            className="font-semibold text-lime-300 underline-offset-4 hover:underline"
          >
            Prenota una chiamata e te lo mostro dal vivo →
          </Link>
        </p>
      </Container>

      <Container id="per-chi" className={sezione}>
        <h2 className={`${h2} max-w-3xl`}>Per chi è</h2>
        <p className={`${lead} max-w-2xl`}>
          Per ogni attività che dipende da{' '}
          <strong className="text-white">
            meteo, turisti e giorno della settimana
          </strong>
          . Lo adatto alla tua, con i tuoi dati.
        </p>
        <SettoriStrumento />
        <div className="mt-8">
          <CtaStrumento
            where="strumento-ai-settori"
            testo="Dimmi che attività hai"
          />
        </div>
      </Container>

      <Container id="fattoria" className={sezione}>
        <Link
          href="/casi-studio/fattoria-bonaparte"
          className={`group grid gap-6 p-5 transition hover:border-lime-300/40 sm:p-8 lg:grid-cols-[1fr_1.1fr] lg:items-center ${panel}`}
        >
          <div>
            <h2 className="text-3xl font-semibold tracking-tight text-white">
              Già al lavoro all’azienda agricola Fattoria Bonaparte
            </h2>
            <p className="mt-3 text-lg text-zinc-400">
              Lo strumento è nato lì, insieme al sito e alla pubblicità. Ecco
              cosa è successo nella stagione 2026.
            </p>
            <span className="mt-4 inline-block text-sm font-semibold text-lime-300 group-hover:underline">
              Leggi il caso →
            </span>
          </div>
          <div className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2">
            {[
              [
                '+111%',
                'prenotazioni al giorno, a parità di turisti sull’isola',
              ],
              [
                '500–800%',
                'ritorno della pubblicità negli eventi della domenica',
              ],
            ].map(([v, e]) => (
              <div key={e} className="bg-[#0d0e11] p-5">
                <p className={`${num} text-3xl`}>{v}</p>
                <p className="mt-1 text-sm text-zinc-400">{e}</p>
              </div>
            ))}
          </div>
        </Link>
      </Container>

      <Container className={sezione}>
        <div id="pilota" className="max-w-3xl scroll-mt-24">
          <h2 className={h2}>In arrivo: la mappa 3D del negozio</h2>
          <p className={lead}>
            Un progetto pilota, ancora in sviluppo, che si aggiunge allo
            strumento AI.{' '}
            <strong className="text-white">
              Chi entra adesso è tra i primi e investe meno.
            </strong>
          </p>
        </div>
        <ProgettiPilota />
      </Container>

      <Contatti source="strumento-ai" />
    </>
  )
}
