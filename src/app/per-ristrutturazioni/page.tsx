import { type Metadata } from 'next'
import {
  LuCamera,
  LuClock,
  LuFileText,
  LuInbox,
  LuMailCheck,
  LuMegaphone,
  LuMonitorSmartphone,
  LuPhoneCall,
  LuRepeat,
  LuSearch,
  LuShieldCheck,
} from 'react-icons/lu'

import { ContactForm } from '@/components/ContactForm'
import { Container } from '@/components/Container'
import { Faq, h2, lead, num, panel, sezione } from '@/components/Sections'
import { SITE_URL } from '@/lib/site'

// Landing for the cold-email campaign to renovation companies in Lombardy and Piedmont.
// Offer, guarantee, places and prices come from the "Piano rifo-dev edilizia" (December 2026).
// The /per- prefix hides the site menu and points the call sticker at #modulo.

const titolo = 'Richieste di preventivo per imprese di ristrutturazione'
const descrizione =
  'Richieste di preventivo per bagni completi, tetti e ristrutturazioni chiavi in mano nella tua zona, in Lombardia e Piemonte. Stima della zona in video, garanzia di 60 giorni, una sola impresa per zona.'

export const metadata: Metadata = {
  title: titolo,
  description: descrizione,
  alternates: { canonical: '/per-ristrutturazioni' },
}

const prove = [
  ['344', 'contatti da Google in otto mesi e mezzo'],
  ['meno di 7 €', 'per ogni contatto'],
  ['3', 'lavori chiusi per 19.500 €'],
  ['~15 €', 'di lavori chiusi per ogni euro di pubblicità'],
]

const compreso: [
  React.ComponentType<{ className?: string }>,
  string,
  string,
][] = [
  [
    LuMegaphone,
    'Campagna Google sui lavori grossi',
    'Annunci che escono quando qualcuno nella tua zona cerca bagni, tetti o ristrutturazioni complete. Con il remarketing, che ricorda la tua impresa a chi ha già visto la pagina.',
  ],
  [
    LuMonitorSmartphone,
    'Una pagina con preventivatore e filtro',
    'Il cliente ottiene una prima cifra e risponde a quattro domande: così ti arrivano richieste serie, non curiosi.',
  ],
  [
    LuMailCheck,
    'Ogni richiesta subito, con una risposta automatica',
    'Ti arriva con lavoro, zona e telefono. Chi chiede riceve subito un’email a nome della tua impresa.',
  ],
  [
    LuInbox,
    'Un elenco delle richieste con la loro fase',
    'Da richiamare, preventivo inviato, chiuso, perso. Niente contatti persi tra email e foglietti.',
  ],
  [
    LuFileText,
    'Un resoconto di una pagina ogni mese',
    'Quante richieste sono arrivate, quanto è costata ognuna e quante sono diventate lavori.',
  ],
  [
    LuSearch,
    'Trovato su Google e su ChatGPT, e il sito',
    'Faccio in modo che chi chiede «chi mi rifà il bagno a…» trovi il tuo nome, e il sito che serve al flusso di richieste lo costruisco io.',
  ],
]

const perChi = [
  'Fate lavori grossi per privati: bagni completi, tetti, ristrutturazioni chiavi in mano, da 8.000 € in su.',
  'Avete una persona che segue i preventivi e posto in agenda per 1–2 lavori in più al mese.',
  'Lavorate in Lombardia o in Piemonte.',
  'Già oggi spendete almeno 300 € al mese per trovare clienti.',
]

const passi: [React.ComponentType<{ className?: string }>, string, string][] = [
  [
    LuPhoneCall,
    'Una chiamata di 30 minuti',
    'Mi dici che lavori vuoi fare di più e in quali paesi. Concordiamo la zona e la scriviamo nel contratto.',
  ],
  [
    LuCamera,
    'Dieci foto dei tuoi lavori',
    'E gli accessi che servono. Il resto lo faccio io.',
  ],
  [
    LuClock,
    'Online entro 14 giorni',
    'Pagina e campagna partono entro 14 giorni da quando ricevo foto e accessi.',
  ],
  [
    LuRepeat,
    'Tu richiami chi chiede',
    'Entro 24 ore. Ogni mese guardiamo insieme i numeri e correggiamo il tiro.',
  ],
]

const faq = [
  {
    q: 'Quanto costa, pubblicità compresa?',
    a: 'Il mio lavoro costa 400 € al mese; l’avvio è compreso se paghi tre mesi anticipati. La pubblicità la paghi direttamente a Google, e la cifra la concordiamo dopo la stima della tua zona, così decidi coi numeri davanti.',
  },
  {
    q: 'Come funziona la garanzia?',
    a: 'Prima di partire ti do una stima delle richieste che puoi aspettarti. Se nei primi 60 giorni ne arriva meno della metà, il mese dopo non lo paghi e continuo finché non ci arriviamo. Vale se spendi in pubblicità il budget concordato e richiami chi chiede entro 24 ore.',
  },
  {
    q: 'Le richieste arrivano anche ad altre imprese?',
    a: 'No. Arrivano dai tuoi annunci e dalla tua pagina, a nome della tua impresa. E nella tua zona, per il tuo tipo di lavoro, lavoro con una sola impresa.',
  },
  {
    q: 'Ho già pagato per contatti che non rispondevano. Cosa cambia?',
    a: 'Il filtro a quattro domande scarta i curiosi prima che ti arrivino, e conto solo chi lascia nome e numero per un lavoro nella tua zona. Se un canale porta richieste scarse, lo vediamo nei numeri del resoconto e lo spegniamo.',
  },
  {
    q: 'Devo rifare il sito?',
    a: 'No. La pagina che serve alle richieste la costruisco io, compresa nel prezzo. Il tuo sito resta com’è.',
  },
  {
    q: 'Da dove vengono i numeri di Saronno?',
    a: 'Dagli annunci dei Servizi locali di Google e dal CRM delle richieste tenuto dall’impresa, tra marzo e novembre 2026. I 19.500 € sono il valore dei lavori firmati, non l’utile.',
  },
]

export default function PerRistrutturazioni() {
  const source = 'landing-ristrutturazioni'
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: titolo,
      description: descrizione,
      url: `${SITE_URL}/per-ristrutturazioni`,
      serviceType: 'Richieste di preventivo da Google',
      audience: {
        '@type': 'BusinessAudience',
        name: 'Imprese di ristrutturazione',
      },
      areaServed: [
        { '@type': 'AdministrativeArea', name: 'Lombardia' },
        { '@type': 'AdministrativeArea', name: 'Piemonte' },
      ],
      provider: { '@id': `${SITE_URL}/#servizio` },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({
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

      {/* Hero: the free zone estimate + the form above the fold */}
      <Container id="hero" className="pt-12 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_27rem] lg:items-start">
          <div>
            <h1 className="text-[2.4rem] leading-[1.08] font-semibold tracking-tight text-white sm:text-6xl">
              Bagni, tetti e ristrutturazioni complete:{' '}
              <span className="text-lime-300">
                richieste di preventivo nella tua zona
              </span>
            </h1>
            <p className="mt-6 text-lg text-zinc-400 sm:text-xl">
              Per imprese di ristrutturazione in Lombardia e Piemonte. Ti mando
              gratis la{' '}
              <strong className="text-white">stima della tua zona</strong> in un
              video di 5 minuti: quante persone cercano i tuoi lavori, quanto
              costano i clic e quante richieste puoi aspettarti.
            </p>
            {/* phones: the form sits below the fold, so this jumps to it */}
            <a
              href="#modulo"
              data-nascondi-adesivo
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-lime-300 px-5 py-3 text-base font-semibold text-black lg:hidden"
            >
              Voglio la stima della mia zona
            </a>
            <dl className="mt-8 grid grid-cols-2 gap-2">
              {prove.map(([v, e]) => (
                <div key={e} className={`px-4 py-3 ${panel}`}>
                  <dd className={`${num} text-2xl`}>{v}</dd>
                  <dt className="mt-1 text-xs text-zinc-400">{e}</dt>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-zinc-500">
              Un’impresa di ristrutturazioni vicino a Saronno, marzo–novembre
              2026. Fonte: annunci dei Servizi locali di Google e CRM
              dell’impresa.
            </p>
          </div>

          <div
            id="modulo"
            data-nascondi-adesivo
            className="relative scroll-mt-24 rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-2xl shadow-black/50 sm:p-6"
          >
            <h2 className="text-xl font-semibold text-white">
              Ricevi la stima della tua zona
            </h2>
            <p className="mt-2 mb-5 text-sm text-zinc-400">
              Ti richiamo, mi dici dove lavori e che lavori vuoi fare di più, e
              ti mando il video. Senza impegno.
            </p>
            <ContactForm
              source={source}
              attivita="Ristrutturazioni"
              submitLabel="Voglio la stima in video"
            />
          </div>
        </div>
      </Container>

      {/* What the 400 € buy */}
      <Container id="cosa-compri" className={sezione}>
        <h2 className={`${h2} max-w-3xl`}>Cosa ricevi per 400 € al mese</h2>
        <p className={`${lead} max-w-2xl`}>
          Tutto quello che serve a far arrivare richieste per lavori grossi, e a
          non perderle. La pubblicità la paghi a parte, direttamente a Google.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {compreso.map(([I, t, d]) => (
            <li key={t} className={`p-5 ${panel}`}>
              <I className="h-5 w-5 text-lime-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm text-zinc-400">{d}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* Guarantee, places per area, price going up */}
      <Container id="garanzia" className={sezione}>
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-lime-300/30 bg-[#0e0f12] p-6 lg:col-span-2">
            <LuShieldCheck className="h-7 w-7 text-lime-300" />
            <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">
              Garanzia sulla stima, 60 giorni
            </h2>
            <p className="mt-3 text-base text-zinc-300">
              Se nei primi 60 giorni arriva{' '}
              <strong className="text-white">
                meno della metà delle richieste stimate
              </strong>
              , il mese dopo non lo paghi e continuo a lavorare finché non ci
              arriviamo.
            </p>
            <p className="mt-3 text-sm text-zinc-400">
              Due condizioni: spendi in pubblicità il budget concordato e
              richiami chi chiede entro 24 ore.
            </p>
          </div>
          <div className={`p-6 ${panel}`}>
            <p className="text-sm text-zinc-400">Il mio lavoro</p>
            <p className={`${num} mt-1 text-5xl`}>400 €</p>
            <p className="text-sm text-zinc-400">
              al mese, pubblicità esclusa. Avvio compreso con tre mesi
              anticipati.
            </p>
            <ul className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm text-zinc-300">
              <li>
                <strong className="text-white">
                  Una sola impresa per zona
                </strong>{' '}
                e per tipo di lavoro: la zona va alla prima che firma.
              </li>
              <li>
                <strong className="text-white">
                  3 posti nel primo trimestre 2027.
                </strong>
              </li>
              <li>
                400 € fino alle prime 3 imprese o al 31 marzo 2027, poi{' '}
                <strong className="text-white">500 €</strong> per i nuovi. Chi
                entra prima tiene 400 € per 12 mesi.
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {/* Qualifier: who this is for */}
      <Container id="per-chi" className={sezione}>
        <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:items-center">
          <div>
            <h2 className={h2}>È per la tua impresa se…</h2>
            <p className={lead}>
              Lavoro con poche imprese alla volta, e solo dove i conti possono
              tornare: per questo prima di partire ti do la stima della zona.
            </p>
          </div>
          <ul className="space-y-3">
            {perChi.map((t) => (
              <li
                key={t}
                className={`flex gap-3 p-4 text-base text-zinc-200 ${panel}`}
              >
                <span className="font-mono text-lime-300">✓</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* Effort and timing */}
      <Container id="come-si-parte" className={sezione}>
        <h2 className={h2}>Quanto lavoro ti chiede</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {passi.map(([I, t, d], i) => (
            <li key={t} className={`relative p-5 ${panel}`}>
              <span className="absolute top-5 right-5 font-mono text-xs text-zinc-600">
                0{i + 1}
              </span>
              <I className="h-5 w-5 text-lime-300" />
              <h3 className="mt-4 text-lg font-semibold text-white">{t}</h3>
              <p className="mt-2 text-sm text-zinc-400">{d}</p>
            </li>
          ))}
        </ol>
        <a
          href="#modulo"
          data-nascondi-adesivo
          className="mt-8 inline-flex items-center justify-center rounded-full bg-lime-300 px-6 py-3 text-base font-semibold text-black transition hover:bg-lime-200"
        >
          Voglio la stima della mia zona
        </a>
      </Container>

      <Faq items={faq} whatsapp={false} />
    </>
  )
}
