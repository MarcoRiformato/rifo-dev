// The AI tool's features, each with a worked example and a small chart. No 'use client':
// imported by both server sections and the client step-by-step viewer.
// Every number here is made up for the example and is not a client's real figure.
import {
  LuBadgeCheck,
  LuBrain,
  LuCalendarDays,
  LuChartLine,
  LuCloudSun,
  LuScale,
  LuShoppingBasket,
  LuSmartphone,
  LuSun,
} from 'react-icons/lu'
import { type IconType } from 'react-icons'

export interface Funzione {
  icon: IconType
  breve: string
  titolo: string
  testo: string
  esempio: React.ReactNode
  grafico: React.ReactNode
}

const b = 'font-semibold text-white'
const mono = 'font-mono text-[11px] text-zinc-500'

function GraficoMese() {
  // cumulative takings: real up to day 12, then the probable band to day 30
  return (
    <svg
      viewBox="0 0 300 160"
      role="img"
      aria-label="Incasso accumulato e fascia probabile fino a fine mese"
      className="h-auto w-full"
    >
      <path d="M20 140H290" stroke="rgb(255 255 255 / 0.15)" />
      <path
        d="M116 108L290 14L290 50Z"
        fill="rgb(255 255 255 / 0.08)"
      />
      <path
        d="M116 108L290 30"
        fill="none"
        stroke="#bef264"
        strokeDasharray="5 5"
        strokeWidth="2"
      />
      <path
        d="M20 140L40 134L56 130L72 124L88 118L104 112L116 108"
        fill="none"
        stroke="#bef264"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="116" cy="108" r="4" fill="#bef264" />
      <text
        x="122"
        y="128"
        textAnchor="start"
        fontSize="10"
        fill="#a1a1aa"
        fontFamily="ui-monospace, monospace"
      >
        oggi, € 4.800
      </text>
      <text
        x="286"
        y="9"
        textAnchor="end"
        fontSize="11"
        fill="#d9f99d"
        fontFamily="ui-monospace, monospace"
      >
        € 11.800
      </text>
      <text
        x="20"
        y="155"
        fontSize="9"
        fill="#71717a"
        fontFamily="ui-monospace, monospace"
      >
        1
      </text>
      <text
        x="290"
        y="155"
        textAnchor="end"
        fontSize="9"
        fill="#71717a"
        fontFamily="ui-monospace, monospace"
      >
        30
      </text>
    </svg>
  )
}

const settimana: [string, number, string, string][] = [
  ['lun', 21, '€ 150', 'bg-rose-400'],
  ['mar', 33, '€ 230', 'bg-amber-300'],
  ['mer', 44, '€ 310', 'bg-amber-300'],
  ['gio', 52, '€ 360', 'bg-sky-300'],
  ['ven', 75, '€ 520', 'bg-lime-300'],
  ['sab', 100, '€ 690', 'bg-lime-300'],
  ['dom', 39, '€ 270', 'bg-amber-300'],
]

function GraficoSettimana() {
  return (
    <div className="flex h-44 items-end gap-2">
      {settimana.map(([g, h, v, c]) => (
        <div key={g} className="flex flex-1 flex-col items-center gap-1.5">
          <span className="font-mono text-[10px] text-zinc-300">{v}</span>
          <span
            className={`w-full rounded-t-md ${c}`}
            style={{ height: `${h * 0.9}px` }}
          />
          <span className={mono}>{g}</span>
        </div>
      ))}
    </div>
  )
}

function GraficoSoglia() {
  const righe: [string, number, string][] = [
    ['sab', 100, '€ 690'],
    ['ven', 75, '€ 520'],
    ['gio', 52, '€ 360'],
    ['lun', 22, '€ 150'],
  ]
  return (
    <div className="relative space-y-3 pt-6">
      <span className="absolute top-0 bottom-0 left-[45%] border-l-2 border-dashed border-amber-300/70" />
      <span className="absolute top-0 left-[45%] ml-2 font-mono text-[11px] text-amber-300">
        pareggio € 310
      </span>
      {righe.map(([g, w, v]) => (
        <div key={g} className="flex items-center gap-3">
          <span className={`w-8 ${mono}`}>{g}</span>
          <span className="h-6 flex-1">
            <span
              className={`flex h-6 items-center justify-end rounded-md pr-2 font-mono text-[11px] text-black ${w < 45 ? 'bg-rose-400' : 'bg-lime-300'}`}
              style={{ width: `${w}%` }}
            >
              {v}
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}

function GraficoFuori() {
  const dati: [string, string][] = [
    ['Hotel della zona', 'pieni all’85%'],
    ['Meteo di sabato', 'sole, 24°'],
    ['Calendario', 'ponte in Germania'],
  ]
  return (
    <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
      <ul className="flex-1 space-y-2">
        {dati.map(([t, v]) => (
          <li key={t} className="rounded-lg bg-white/5 px-3 py-2">
            <p className={mono}>{t}</p>
            <p className="text-sm text-zinc-200">{v}</p>
          </li>
        ))}
      </ul>
      <span
        aria-hidden="true"
        className="self-center text-2xl text-zinc-600 sm:rotate-0"
      >
        →
      </span>
      <div className="rounded-xl border border-lime-300/30 bg-lime-300/10 p-4 text-center">
        <p className={mono}>stima sabato</p>
        <p className="font-mono text-3xl font-semibold text-lime-300">€ 690</p>
        <p className="text-xs text-zinc-400">+30% su un sabato normale</p>
      </div>
    </div>
  )
}

function GraficoImpara() {
  return (
    <svg
      viewBox="0 0 300 160"
      role="img"
      aria-label="L’errore delle previsioni scende settimana dopo settimana"
      className="h-auto w-full"
    >
      <path d="M30 20V130H290" fill="none" stroke="rgb(255 255 255 / 0.15)" />
      <path
        d="M40 30L75 55L110 62L145 82L180 88L215 98L250 102L285 106L285 120L250 118L215 114L180 108L145 104L110 90L75 80L40 60Z"
        fill="rgb(190 242 100 / 0.1)"
      />
      <path
        d="M40 45L75 68L110 76L145 93L180 98L215 106L250 110L285 113"
        fill="none"
        stroke="#bef264"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <text
        x="34"
        y="16"
        fontSize="9"
        fill="#71717a"
        fontFamily="ui-monospace, monospace"
      >
        errore
      </text>
      <text
        x="40"
        y="146"
        fontSize="9"
        fill="#71717a"
        fontFamily="ui-monospace, monospace"
      >
        sett. 1
      </text>
      <text
        x="285"
        y="146"
        textAnchor="end"
        fontSize="9"
        fill="#71717a"
        fontFamily="ui-monospace, monospace"
      >
        sett. 8
      </text>
    </svg>
  )
}

function GraficoPrecisione() {
  const righe: [string, string, string, boolean][] = [
    ['lun', '€ 160', '€ 150', true],
    ['mar', '€ 240', '€ 255', true],
    ['mer', '€ 300', '€ 410', false],
    ['gio', '€ 370', '€ 355', true],
    ['ven', '€ 480', '€ 455', true],
  ]
  return (
    <table className="w-full text-left text-sm">
      <thead>
        <tr className={mono}>
          <th className="pb-2 font-normal">giorno</th>
          <th className="pb-2 font-normal">previsto</th>
          <th className="pb-2 font-normal">vero</th>
          <th className="pb-2 font-normal">nella fascia</th>
        </tr>
      </thead>
      <tbody className="font-mono text-zinc-200">
        {righe.map(([g, p, v, ok]) => (
          <tr key={g} className="border-t border-white/10">
            <td className="py-2 text-zinc-400">{g}</td>
            <td>{p}</td>
            <td>{v}</td>
            <td className={ok ? 'text-lime-300' : 'text-amber-300'}>
              {ok ? 'sì' : 'no, festa privata'}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function GraficoVendite() {
  const ore = [30, 70, 95, 60, 12, 8, 10, 35, 80, 100, 85, 40]
  return (
    <div>
      <div className="flex h-32 items-end gap-1.5">
        {ore.map((h, n) => (
          <span
            key={n}
            className={`flex-1 rounded-t ${h < 15 ? 'bg-white/15' : 'bg-lime-300/80'}`}
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
      <div className={`mt-1.5 flex justify-between ${mono}`}>
        <span>11</span>
        <span className="text-amber-300">15–17 quasi vuoto</span>
        <span>22</span>
      </div>
      <p className="mt-4 rounded-lg bg-white/5 px-3 py-2 text-sm text-zinc-200">
        <span className="font-semibold text-lime-300">
          Tagliere + vino rosso
        </span>
        : insieme in 7 conti su 10
      </p>
    </div>
  )
}

function GraficoTelefono() {
  return (
    <div className="mx-auto w-52 rounded-[1.75rem] border-4 border-zinc-700 bg-zinc-950 p-4">
      <p className={mono}>incasso di oggi</p>
      <p className="mt-1 rounded-lg bg-white/5 px-3 py-2 font-mono text-2xl text-white">
        € 612
      </p>
      <p className={`mt-3 ${mono}`}>che tempo ha fatto?</p>
      <div className="mt-1 grid grid-cols-3 gap-2">
        <span className="flex justify-center rounded-lg bg-lime-300/20 py-2 text-lime-300 ring-1 ring-lime-300/50">
          <LuSun className="h-5 w-5" />
        </span>
        <span className="flex justify-center rounded-lg bg-white/5 py-2 text-zinc-500">
          <LuCloudSun className="h-5 w-5" />
        </span>
        <span className="flex justify-center rounded-lg bg-white/5 py-2 font-mono text-xs leading-5 text-zinc-500">
          ☂
        </span>
      </div>
      <p className="mt-4 rounded-full bg-lime-300 py-2 text-center text-sm font-semibold text-black">
        Salva
      </p>
    </div>
  )
}

export const funzioni: Funzione[] = [
  {
    icon: LuChartLine,
    breve: 'Incasso del mese',
    titolo: 'Quanto incasserai a fine mese, già da oggi',
    testo:
      'Una stima centrale e una fascia probabile: 8 volte su 10 l’incasso cade lì dentro. Si aggiorna ogni sera.',
    esempio: (
      <>
        È il 12 e hai incassato <span className={b}>€ 4.800</span>. Lo strumento
        ti dice che chiuderai il mese tra € 9.900 e € 13.600, più probabilmente
        intorno a <span className={b}>€ 11.800</span>. Il fornitore ti propone
        un ordine grosso? <em>Sai già se te lo puoi permettere.</em>
      </>
    ),
    grafico: <GraficoMese />,
  },
  {
    icon: LuCalendarDays,
    breve: 'La settimana',
    titolo: 'Quali giorni della prossima settimana ti faranno guadagnare',
    testo:
      'Per ogni giorno la stima, il meteo previsto e un giudizio chiaro: copre tutto, conviene aprire, al limite, rischio perdita.',
    esempio: (
      <>
        Domenica è prevista pioggia e la giornata è{' '}
        <span className="font-semibold text-amber-300">al limite</span>. Metti{' '}
        <span className={b}>una persona in meno in turno</span> e sposti la
        consegna del pesce a venerdì, che invece <em>copre tutto</em>.
      </>
    ),
    grafico: <GraficoSettimana />,
  },
  {
    icon: LuScale,
    breve: 'Aprire o chiudere',
    titolo: 'Quando ti conviene tenere chiuso',
    testo:
      'Calcola quanto devi incassare per coprire personale, merce e costi fissi, e sotto quale cifra aprire costa più che restare chiusi.',
    esempio: (
      <>
        Per coprire una giornata ti servono <span className={b}>€ 310</span>.
        Lunedì la stima è € 150:{' '}
        <span className="font-semibold text-rose-300">
          aprire ti costerebbe più che restare chiuso
        </span>
        . Lo sai la settimana prima, <em>non a fine mese guardando il conto</em>
        .
      </>
    ),
    grafico: <GraficoSoglia />,
  },
  {
    icon: LuCloudSun,
    breve: 'Meteo e turisti',
    titolo: 'Sa già se pioverà e quanti turisti arriveranno',
    testo:
      'Presenze negli hotel della zona, previsioni del tempo, giorno della settimana, ponti e ferie dei turisti stranieri.',
    esempio: (
      <>
        Hotel della zona pieni, sole e un ponte festivo in Germania: la stima
        del sabato sale del <span className={b}>30%</span>. Chiami un aiuto in
        più e ordini più merce <em>prima che te lo dica la fila alla porta</em>.
      </>
    ),
    grafico: <GraficoFuori />,
  },
  {
    icon: LuBrain,
    breve: 'Migliora da solo',
    titolo: 'Più lo usi, più diventa preciso',
    testo:
      'Ogni incasso registrato lo corregge e i giorni recenti pesano di più. Una giornata fuori dal normale, un gruppo o un evento, non falsa le previsioni.',
    esempio: (
      <>
        Le prime settimane sbaglia di più, poi{' '}
        <span className={b}>l’errore scende</span> a ogni incasso che scrivi. Un
        matrimonio da 60 persone non lo confonde:{' '}
        <em>lo riconosce come giornata eccezionale</em> e non lo usa per
        prevedere il sabato dopo.
      </>
    ),
    grafico: <GraficoImpara />,
  },
  {
    icon: LuShoppingBasket,
    breve: 'Prodotti e orari',
    titolo: 'Cosa ti fa guadagnare di più, e a che ora',
    testo:
      'Dai prodotti venduti capisce cosa va di più e di meno, cosa si vende insieme, che prezzi fare e con quali orari e turni aprire.',
    esempio: (
      <>
        Tagliere e vino rosso escono insieme in 7 conti su 10:{' '}
        <span className={b}>diventano una proposta fissa</span> nel menù. Tra le
        15 e le 17 non entra quasi nessuno:{' '}
        <em>è l’ora giusta per chiudere la cucina</em>.
      </>
    ),
    grafico: <GraficoVendite />,
  },
  {
    icon: LuSmartphone,
    breve: 'Dal telefono',
    titolo: 'Dieci secondi a sera, dal telefono',
    testo:
      'A fine giornata scrivi il totale e il tempo che ha fatto. I dati restano salvati e li ritrovi da ogni dispositivo.',
    esempio: (
      <>
        Alle 23 apri il telefono, scrivi <span className={b}>612</span> e tocchi
        il sole. <em>Fatto.</em> Domattina la previsione del mese è già
        aggiornata, sul telefono e sul computer.
      </>
    ),
    grafico: <GraficoTelefono />,
  },
  {
    icon: LuBadgeCheck,
    breve: 'Affidabilità',
    titolo: 'Ti dice quanto puoi fidarti',
    testo:
      'Ogni giorno confronta la previsione della sera prima con l’incasso vero e ti mostra l’errore. Niente scatola nera.',
    esempio: (
      <>
        Ieri sera prevedeva € 480, hai incassato € 455:{' '}
        <span className="font-semibold text-lime-300">dentro la fascia</span>.
        Mercoledì no, c’era una festa privata, e lo vedi scritto.{' '}
        <em>Sai sempre quanto fidarti.</em>
      </>
    ),
    grafico: <GraficoPrecisione />,
  },
]
