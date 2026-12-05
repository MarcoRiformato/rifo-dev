// The revenue-forecast AI tool built for Fattoria Bonaparte: a mock of its screen (numbers are
// made up and deliberately far from the real ones, labelled "esempio"), the home teaser and the
// blocks of the /strumento-ai page, including the pilot projects.
import Link from 'next/link'
import {
  LuBedDouble,
  LuBike,
  LuBadgeCheck,
  LuConstruction,
  LuHandshake,
  LuTrophy,
  LuWallet,
  LuBrain,
  LuStore,
  LuUtensils,
} from 'react-icons/lu'
import { type IconType } from 'react-icons'

import { Container } from '@/components/Container'
import { funzioni } from '@/components/strumento-funzioni'
import { h2, Icona, lead, num, panel } from '@/components/Sections'
import { WhatsAppButton } from '@/components/WhatsApp'

const giudizi = {
  tutto: ['Copre tutto', 'bg-lime-300/15 text-lime-300'],
  aprire: ['Conviene aprire', 'bg-sky-300/15 text-sky-300'],
  limite: ['Al limite', 'bg-amber-300/15 text-amber-300'],
  perdita: ['Rischio perdita', 'bg-rose-400/15 text-rose-300'],
} as const

function Meteo({ tipo }: { tipo: 'sole' | 'nuvole' | 'pioggia' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-label={tipo}
      className="h-4 w-4 text-zinc-400"
    >
      {tipo === 'sole' ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4" />
        </>
      ) : (
        <>
          <path d="M7 16h10a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.2A2.9 2.9 0 0 0 7 16z" />
          {tipo === 'pioggia' && <path d="M9 19l-1 2M13 19l-1 2M17 19l-1 2" />}
        </>
      )}
    </svg>
  )
}

const giorni: [
  string,
  'sole' | 'nuvole' | 'pioggia',
  string,
  number,
  keyof typeof giudizi,
][] = [
  ['gio 11', 'nuvole', '€ 360', 52, 'aprire'],
  ['ven 12', 'sole', '€ 520', 75, 'tutto'],
  ['sab 13', 'sole', '€ 690', 94, 'tutto'],
  ['dom 14', 'pioggia', '€ 270', 38, 'limite'],
  ['lun 15', 'pioggia', '€ 150', 21, 'perdita'],
]

export function SchermataStrumento({ className = '' }: { className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-lime-300/10 blur-3xl"
      />
      <figure className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/95 shadow-2xl shadow-black/50">
        <figcaption className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
          <span className="flex items-center gap-2 font-mono text-xs text-zinc-300">
            <LuBrain aria-hidden="true" className="h-4 w-4 text-lime-300" />
            Previsione del mese · aggiornata ieri
          </span>
          <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
            esempio
          </span>
        </figcaption>
        <div className="p-5">
          <p className="text-sm text-zinc-400">
            Incasso del mese, stima centrale
          </p>
          <p className={`${num} mt-1 text-4xl text-white`}>€ 11.800</p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            probabile tra € 9.900 e € 13.600
          </p>
          <div className="relative mt-3 h-2.5 rounded-full bg-white/10">
            <div className="absolute inset-y-0 left-0 w-[41%] rounded-full bg-lime-300" />
            <div className="absolute inset-y-0 left-[58%] w-[30%] rounded-full bg-white/25" />
          </div>
          <div className="mt-1.5 flex justify-between font-mono text-[11px] text-zinc-500">
            <span>già incassato</span>
            <span>fascia probabile</span>
          </div>
        </div>
        <ul className="space-y-1.5 border-t border-white/10 p-4">
          {giorni.map(([g, meteo, stima, barra, giudizio]) => (
            <li
              key={g}
              className="grid grid-cols-[3.25rem_1.25rem_1fr_auto] items-center gap-2 rounded-lg bg-white/[0.04] px-3 py-2 text-sm"
            >
              <span className="font-mono text-xs text-zinc-300">{g}</span>
              <Meteo tipo={meteo} />
              <span className="flex items-center gap-2">
                <span className="h-1.5 flex-1 rounded-full bg-white/10">
                  <span
                    className="block h-1.5 rounded-full bg-lime-300/70"
                    style={{ width: `${barra}%` }}
                  />
                </span>
                <span className="font-mono text-xs text-white tabular-nums">
                  {stima}
                </span>
              </span>
              <span
                className={`rounded-full px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${giudizi[giudizio][1]}`}
              >
                {giudizi[giudizio][0]}
              </span>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 border-t border-white/10 px-5 py-3 text-xs text-zinc-400">
          <LuBadgeCheck
            aria-hidden="true"
            className="h-4 w-4 flex-none text-lime-300"
          />
          <span>
            Il modello ci sta prendendo?{' '}
            <span className="font-semibold text-white">17 giorni su 20</span>{' '}
            dentro la fascia prevista.
          </span>
        </p>
      </figure>
    </div>
  )
}

export const settori: [IconType, string, string, string][] = [
  [
    LuUtensils,
    'Ristorazione',
    'Ristoranti, pizzerie, bar, agriturismi',
    'Quanti coperti aspettarti, quante persone in turno, quali sere conviene restare chiusi e cosa spingere in sala.',
  ],
  [
    LuBedDouble,
    'Strutture ricettive',
    'Hotel, B&B, case vacanza, campeggi',
    'Quante presenze aspettarti nelle prossime settimane, quando ritoccare i prezzi e quando serve più personale.',
  ],
  [
    LuBike,
    'Noleggi',
    'Bici, scooter, auto, barche',
    'Quanti mezzi tenere pronti, quali giorni il meteo ti svuota il piazzale e quando conviene fare pubblicità.',
  ],
  [
    LuStore,
    'Negozi',
    'Botteghe, negozi in zone turistiche, prodotti tipici',
    'Quanto incasserai giorno per giorno, con quali orari aprire e quanta merce ordinare.',
  ],
]

export function StrumentoAIHome() {
  return (
    <Container className="mt-20 sm:mt-24" id="strumento-ai">
      <div className="grid gap-8 rounded-3xl border border-lime-300/20 bg-[#0b0c0f] bg-gradient-to-br from-lime-300/[0.07] to-transparent p-5 sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:items-center">
        <div>
          <h2 className={h2}>Uno strumento AI che prevede gli incassi</h2>
          <p className={lead}>
            L’ho costruito per l’azienda agricola Fattoria Bonaparte, all’Elba. Ogni
            sera gli dai l’incasso e lui ricalcola il mese: quanto entrerà,
            quali giorni coprono i costi, quando conviene restare chiusi, cosa
            vende e a che ore.
          </p>
          <ul className="mt-5 space-y-3 text-base text-zinc-200">
            {funzioni.slice(0, 4).map(({ icon: I, titolo: t }) => (
              <li key={t} className="flex items-center gap-3">
                <I
                  aria-hidden="true"
                  className="h-5 w-5 flex-none text-lime-300"
                />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/strumento-ai"
              className="inline-flex items-center justify-center rounded-full bg-lime-300 px-6 py-3 text-base font-semibold whitespace-nowrap text-black transition hover:bg-lime-200"
            >
              Guarda cosa fa
            </Link>
            <span className="text-center text-sm text-zinc-400 sm:text-left">
              Per ristoranti, strutture ricettive, noleggi e negozi.
            </span>
          </div>
        </div>
        <SchermataStrumento />
      </div>
    </Container>
  )
}

export function SettoriStrumento() {
  return (
    <div className="mt-8 grid gap-4 sm:grid-cols-2">
      {settori.map(([I, t, chi, cosa]) => (
        <div key={t} className={`flex gap-4 p-5 ${panel}`}>
          <Icona icon={I} />
          <div>
            <h3 className="text-xl font-semibold text-white">{t}</h3>
            <p className="font-mono text-xs text-zinc-500">{chi}</p>
            <p className="mt-3 text-base text-zinc-400">{cosa}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Top-down sketch of a shop with estimated customer paths: illustrates the 3D shop-map pilot.
const etichetta = { fontSize: 9, fontFamily: 'ui-monospace, monospace' }

// Top-down sketch of a shop: estimated customer paths and numbered placement proposals.
function MappaNegozio() {
  return (
    <svg
      viewBox="0 0 320 214"
      role="img"
      aria-label="Pianta di un negozio vista dall’alto con i percorsi dei clienti e le proposte di posizione dei prodotti"
      className="h-auto w-full"
    >
      <defs>
        <pattern
          id="griglia-negozio"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <path d="M16 0H0V16" fill="none" stroke="rgb(255 255 255 / 0.05)" />
        </pattern>
      </defs>
      <rect
        x="8"
        y="8"
        width="304"
        height="184"
        rx="10"
        fill="url(#griglia-negozio)"
        stroke="rgb(255 255 255 / 0.25)"
        strokeWidth="2"
      />
      <path d="M130 192h60" stroke="#0d0e11" strokeWidth="4" />
      <path
        d="M130 192a30 30 0 0 1 30-30"
        fill="none"
        stroke="rgb(255 255 255 / 0.3)"
        strokeDasharray="3 3"
      />
      {/* arredi */}
      <rect
        x="226"
        y="30"
        width="62"
        height="120"
        rx="4"
        fill="rgb(255 255 255 / 0.08)"
        stroke="rgb(255 255 255 / 0.25)"
      />
      <rect
        x="24"
        y="24"
        width="150"
        height="16"
        rx="3"
        fill="rgb(255 255 255 / 0.08)"
        stroke="rgb(255 255 255 / 0.2)"
      />
      <rect
        x="24"
        y="60"
        width="16"
        height="100"
        rx="3"
        fill="rgb(255 255 255 / 0.08)"
        stroke="rgb(255 255 255 / 0.2)"
      />
      <rect
        x="84"
        y="80"
        width="70"
        height="36"
        rx="4"
        fill="rgb(190 242 100 / 0.12)"
        stroke="rgb(190 242 100 / 0.6)"
      />
      <rect
        x="186"
        y="150"
        width="30"
        height="22"
        rx="3"
        fill="rgb(251 191 36 / 0.12)"
        stroke="rgb(251 191 36 / 0.6)"
      />
      {/* percorsi stimati */}
      <path
        d="M160 186C160 150 120 140 110 126C96 108 60 120 56 96C52 70 110 56 190 60C222 62 214 110 220 128"
        fill="none"
        stroke="#bef264"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 5"
      />
      <path
        d="M168 186C176 160 200 150 216 136"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="6 5"
      />
      {/* etichette */}
      <text x="99" y="35" textAnchor="middle" fill="#a1a1aa" {...etichetta}>
        olio e aceto
      </text>
      <text
        x="35"
        y="110"
        textAnchor="middle"
        fill="#a1a1aa"
        transform="rotate(-90 35 110)"
        {...etichetta}
      >
        vini
      </text>
      <text x="119" y="101" textAnchor="middle" fill="#d9f99d" {...etichetta}>
        assaggio
      </text>
      <text x="257" y="94" textAnchor="middle" fill="#a1a1aa" {...etichetta}>
        banco
      </text>
      <text x="201" y="185" textAnchor="middle" fill="#fcd34d" {...etichetta}>
        miele
      </text>
      <text x="160" y="208" textAnchor="middle" fill="#a1a1aa" {...etichetta}>
        ingresso
      </text>
      {/* proposte numerate */}
      {[
        [119, 72, '1'],
        [201, 142, '2'],
        [54, 74, '3'],
      ].map(([x, y, n]) => (
        <g key={n}>
          <circle cx={x} cy={y} r="8" fill="#f43f5e" />
          <text
            x={x}
            y={Number(y) + 3}
            textAnchor="middle"
            fontSize="10"
            fontWeight="700"
            fill="white"
          >
            {n}
          </text>
        </g>
      ))}
    </svg>
  )
}

const proposte = [
  'L’olio si assaggia dove la gente si ferma, non sulla cassa',
  'Il miele all’ingresso, dove passa anche chi va dritto al banco',
  'Taglieri accanto al vino che si compra insieme',
]

const vantaggi: [IconType, string][] = [
  [LuTrophy, 'Sei tra i primi a usarlo, prima dei concorrenti della tua zona'],
  [LuWallet, 'Investi meno di quanto costerà quando sarà completo'],
  [LuHandshake, 'Lo sviluppiamo sulle esigenze del tuo negozio'],
]

export function ProgettiPilota() {
  return (
    <div
      className={`mt-8 grid overflow-hidden lg:grid-cols-[1fr_1.15fr] ${panel}`}
    >
      <div className="border-b border-white/10 bg-[#0d0e11] p-4 sm:p-6 lg:border-r lg:border-b-0">
        <MappaNegozio />
        <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-[11px] text-zinc-500">
          <span>
            <span className="text-lime-300">- - -</span> giro dei clienti
          </span>
          <span>
            <span className="text-amber-300">- - -</span> chi va dritto al banco
          </span>
          <span>esempio</span>
        </p>
        <ol className="mt-4 space-y-2">
          {proposte.map((t, n) => (
            <li key={t} className="flex gap-3 text-sm text-zinc-300">
              <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white">
                {n + 1}
              </span>
              {t}
            </li>
          ))}
        </ol>
      </div>
      <div className="p-5 sm:p-7">
        <div className="flex items-center gap-3">
          <Icona icon={LuConstruction} tono="amber" />
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
            Progetto pilota · in sviluppo
          </span>
        </div>
        <h3 className="mt-4 text-2xl font-semibold text-white">
          Mappa 3D del negozio: dove mettere scaffali e prodotti
        </h3>
        <p className="mt-3 text-base text-zinc-400">
          È un’estensione dello strumento AI. Parte da quello che vendi davvero,{' '}
          <strong className="text-white">
            cosa va di più, cosa si compra insieme e a che ora
          </strong>
          , e da foto e misure del negozio, che ricostruisce in 2D e in 3D.
        </p>
        <p className="mt-3 text-base text-zinc-400">
          Poi stima{' '}
          <strong className="text-white">
            dove cammina la gente e dove si ferma
          </strong>{' '}
          e ti propone la disposizione: quale prodotto su quale scaffale, cosa
          mettere all’ingresso e cosa vicino al banco, cosa affiancare. Lo scopo
          è vendere{' '}
          <strong className="text-white">
            più pezzi, con uno scontrino medio più alto
          </strong>{' '}
          e quindi un incasso più alto.{' '}
          <em>La vedi in 3D prima di spostare un solo scaffale.</em>
        </p>
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p className="text-sm font-semibold text-white">
            Perché entrare adesso
          </p>
          <ul className="mt-3 space-y-2">
            {vantaggi.map(([I, t]) => (
              <li
                key={t}
                className="flex items-center gap-3 text-sm text-zinc-300"
              >
                <I
                  aria-hidden="true"
                  className="h-4 w-4 flex-none text-lime-300"
                />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-sm text-zinc-500">
          Lo stiamo sviluppando nell’azienda agricola Fattoria Bonaparte. Essendo
          un progetto pilota va ancora perfezionato, e lo perfezioniamo insieme
          a chi lo usa.
        </p>
        <div className="mt-6">
          <CtaStrumento
            where="strumento-ai-pilota"
            testo="Voglio la mappa del mio negozio"
          />
        </div>
      </div>
    </div>
  )
}

export function CtaStrumento({
  where,
  testo = 'Voglio lo strumento per la mia attività',
}: {
  where: string
  testo?: string
}) {
  return (
    <div className="flex flex-col sm:flex-row">
      <WhatsAppButton where={where}>{testo}</WhatsAppButton>
    </div>
  )
}
