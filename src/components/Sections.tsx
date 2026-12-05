// Page sections. A future landing (per campaign or sector) is a new page that composes
// these, e.g. <Casi /> <Esclusiva /> <Contatti source="landing-cucine" />.
// Every number shown here comes from src/lib/casi.ts or the clients' data; mock-ups are labelled "esempio".
import Link from 'next/link'
import Image from 'next/image'
import { type IconType } from 'react-icons'
import {
  LuBot,
  LuCalculator,
  LuCode,
  LuExternalLink,
  LuFileText,
  LuInbox,
  LuLayoutDashboard,
  LuMapPin,
  LuMegaphone,
  LuMousePointerClick,
  LuPhoneCall,
  LuRocket,
  LuSearch,
  LuShieldCheck,
  LuShoppingCart,
  LuSmartphone,
  LuWaves,
  LuWorkflow,
} from 'react-icons/lu'

import { Container } from '@/components/Container'
import { ContactForm } from '@/components/ContactForm'
import { WhatsAppButton } from '@/components/WhatsApp'
import { altriProgetti, casi, type Progetto } from '@/lib/casi'
import fotoMarco from '@/images/marco.jpg'

export const h2 =
  'text-3xl font-semibold tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.1]'
export const lead = 'mt-4 text-lg text-zinc-400'
export const panel = 'rounded-2xl border border-white/10 bg-[#0e0f12]'
export const num =
  'font-mono font-semibold tracking-tight whitespace-nowrap tabular-nums text-lime-300'
export const sezione = 'mt-20 sm:mt-24'

// Icon tile used on cards across the site (react-icons/lu, already installed).
export function Icona({
  icon: I,
  tono = 'lime',
  className = '',
}: {
  icon: IconType
  tono?: 'lime' | 'amber' | 'sky'
  className?: string
}) {
  const colori = {
    lime: 'bg-lime-300/10 text-lime-300 ring-lime-300/25',
    amber: 'bg-amber-400/10 text-amber-300 ring-amber-400/25',
    sky: 'bg-sky-300/10 text-sky-300 ring-sky-300/25',
  }
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-xl ring-1 ${colori[tono]} ${className}`}
    >
      <I className="h-5 w-5" />
    </span>
  )
}

// Section call to action: one WhatsApp button worded for the section (never two CTAs side by side).
export function Cta({
  where,
  testo,
  className = '',
}: {
  where: string
  testo: string
  className?: string
}) {
  return (
    <div className={`flex flex-col sm:flex-row ${className}`}>
      <WhatsAppButton where={where}>{testo}</WhatsAppButton>
    </div>
  )
}

export function DettagliInChiamata({ className = '' }: { className?: string }) {
  return (
    <p className={`text-sm text-zinc-400 ${className}`}>
      Per conoscere i casi più nel dettaglio,{' '}
      <Link
        href="/contatti"
        className="font-semibold text-lime-300 underline-offset-4 hover:underline"
      >
        prenota una telefonata
      </Link>
      .
    </p>
  )
}

function Kpi({
  valore,
  etichetta,
  className = '',
}: {
  valore: string
  etichetta: string
  className?: string
}) {
  return (
    <div className={className}>
      <p className={`${num} text-lg sm:text-3xl lg:text-2xl`}>{valore}</p>
      <p className="mt-1.5 text-sm text-zinc-400">{etichetta}</p>
    </div>
  )
}

function Esempio() {
  return (
    <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[11px] text-zinc-500">
      esempio
    </span>
  )
}

// Real Eco Efficiency numbers, November 2026 (see casi.ts).
function PannelloEco() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-6 rounded-[2rem] bg-lime-300/10 blur-3xl"
      />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/90 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="hidden gap-1.5 sm:flex">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
            </span>
            <Link
              href="/casi-studio/ecoefficiency"
              className="font-mono text-xs whitespace-nowrap text-zinc-300 underline-offset-4 hover:text-lime-300 hover:underline"
            >
              Eco Efficiency · nov 2026 →
            </Link>
          </div>
          <span className="flex items-center gap-1.5 font-mono text-[11px] whitespace-nowrap text-lime-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime-300" />
            dati reali
          </span>
        </div>
        <div className="grid grid-cols-3 gap-px bg-white/10">
          <Kpi
            valore="23"
            etichetta="richieste vere nel mese"
            className="bg-zinc-900 p-4 sm:p-5"
          />
          <Kpi
            valore="+410%"
            etichetta="apparizioni su Google sul 2025"
            className="bg-zinc-900 p-4 sm:p-5"
          />
          <Kpi
            valore="+1.600%"
            etichetta="nelle risposte AI di Google"
            className="bg-zinc-900 p-4 sm:p-5"
          />
        </div>
        <div className="border-t border-white/10 p-5">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-400">
              Chiede il preventivo alla prima visita
            </span>
            <span className="font-mono text-white">84%</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-white/10">
            <div className="h-2 w-[84%] rounded-full bg-lime-300" />
          </div>
        </div>
      </div>
      <div className="absolute top-full right-6 -mt-3 hidden w-72 rounded-xl border border-white/10 bg-zinc-800/95 p-4 shadow-2xl shadow-black/60 backdrop-blur sm:block">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-white">
            Nuova richiesta di preventivo
          </p>
          <Esempio />
        </div>
        <p className="mt-1 text-sm text-zinc-400">
          Sostituzione 6 finestre · casa indipendente
        </p>
      </div>
    </div>
  )
}

export function Hero() {
  return (
    <Container id="hero" className="overflow-x-clip pt-10 sm:pt-16">
      <div className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div>
          <h1 className="text-[2.6rem] leading-[1.05] font-semibold tracking-tight text-white sm:text-6xl">
            Ti porto richieste di preventivo vere,{' '}
            <span className="text-lime-300">a un costo chiaro.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-zinc-400 sm:text-xl">
            Lavoro con imprese di serramenti, ristrutturazioni, edilizia, cucine
            e bagni. Faccio in modo che chi cerca i tuoi lavori su Google e su
            ChatGPT{' '}
            <strong className="text-white">
              trovi te e ti chieda un preventivo
            </strong>
            . Ogni mese sai quante richieste sono arrivate e{' '}
            <em>quanto ti è costata ognuna</em>.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row">
            <WhatsAppButton where="hero" />
          </div>
        </div>
        <div className="sm:pb-16">
          <PannelloEco />
        </div>
      </div>
    </Container>
  )
}

export function NumeriClienti() {
  const items = [
    [
      '344',
      'contatti da Google in otto mesi e mezzo',
      'Ristrutturazioni Saronno',
    ],
    ['+1.600%', 'apparizioni nelle risposte AI di Google', 'Eco Efficiency'],
    ['+440%', 'clic da Google senza pubblicità', 'JD Events'],
    ['+111%', 'prenotazioni, a parità di turisti', 'Fattoria Bonaparte'],
  ]
  return (
    <Container id="numeri" className="mt-16 sm:mt-20">
      <dl
        className={`grid grid-cols-2 gap-px overflow-hidden lg:grid-cols-4 ${panel} bg-white/10`}
      >
        {items.map(([v, e, c]) => (
          <div key={e} className="bg-[#0b0c0f] p-5 sm:p-6">
            <dd className={`${num} text-xl sm:text-4xl`}>{v}</dd>
            <dt className="mt-1.5 text-sm text-zinc-300">{e}</dt>
            <p className="mt-0.5 font-mono text-xs text-zinc-500">{c}</p>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-right text-sm">
        <Link
          href="/#casi-studio"
          className="font-semibold text-lime-300 underline-offset-4 hover:underline"
        >
          Come ci siamo arrivati →
        </Link>
      </p>
    </Container>
  )
}

export function Problemi() {
  const items: [IconType, string][] = [
    [
      LuMegaphone,
      'Hai speso in pubblicità e non sai quante telefonate ti ha portato davvero.',
    ],
    [LuInbox, 'Il sito c’è, ma da lì non ti scrive quasi nessuno.'],
    [
      LuSearch,
      'Chi cerca “infissi” o “rifare il bagno” col nome del tuo paese trova i concorrenti.',
    ],
    [LuWaves, 'I contatti arrivano a ondate: un mese pieno, poi il vuoto.'],
  ]
  return (
    <Container id="problemi" className={sezione}>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className={h2}>Ti suona familiare?</h2>
          <p className={lead}>
            Il problema <em>quasi mai è il tuo lavoro</em>. È che chi ti
            cercherebbe <strong className="text-white">non ti trova</strong>, o
            ti trova e non ha un motivo semplice per chiederti un preventivo
            subito.
          </p>
          <Cta
            where="problemi"
            testo="Raccontami il tuo caso"
            className="mt-7"
          />
        </div>
        <ul className="space-y-3">
          {items.map(([I, t]) => (
            <li key={t} className={`flex items-center gap-4 p-4 ${panel}`}>
              <Icona icon={I} tono="amber" />
              <span className="text-base text-zinc-200 sm:text-lg">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  )
}

function Modulo({
  icona,
  titolo,
  testo,
  className = '',
  children,
}: {
  icona: IconType
  titolo: string
  testo: React.ReactNode
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`p-5 sm:p-6 ${panel} ${className}`}>
      {children}
      <h3 className="mt-6 flex items-center gap-3 text-xl font-semibold text-white">
        <Icona icon={icona} />
        {titolo}
      </h3>
      <p className="mt-2 text-base text-zinc-400">{testo}</p>
    </div>
  )
}

export function Servizi() {
  return (
    <Container className={sezione} id="servizi">
      <h2 className={`${h2} max-w-3xl`}>Cosa faccio per te</h2>
      <p className={`${lead} max-w-2xl`}>
        Campagne, visibilità su Google e ChatGPT e il sito: tutto compreso nel
        canone, con un solo scopo:{' '}
        <strong className="text-white">
          più richieste di preventivo, a un costo che conosci
        </strong>
        .
      </p>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        <Modulo
          className="lg:col-span-2"
          icona={LuMousePointerClick}
          titolo="Richieste da Google"
          testo="Campagne Google che si accendono solo quando qualcuno nella tua zona cerca i lavori che fai. Niente curiosi da tutta Italia, niente cercatori di lavoro: conto solo chi lascia nome e numero."
        >
          <div className="rounded-xl border border-white/10 bg-zinc-900 p-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-1 items-center gap-3 rounded-full bg-white/5 px-4 py-2.5 text-sm text-zinc-300">
                <LuSearch
                  aria-hidden="true"
                  className="h-4 w-4 flex-none text-zinc-500"
                />
                sostituzione finestre saronno
              </div>
              <Esempio />
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="rounded-md bg-white/5 px-2.5 py-1.5 text-zinc-400">
                ricerca nella tua zona
              </span>
              <span className="text-zinc-600">→</span>
              <span className="rounded-md bg-white/5 px-2.5 py-1.5 text-zinc-400">
                il tuo annuncio
              </span>
              <span className="text-zinc-600">→</span>
              <span className="rounded-md bg-lime-300/15 px-2.5 py-1.5 text-lime-300">
                richiesta con nome e numero
              </span>
            </div>
          </div>
        </Modulo>
        <Modulo
          icona={LuBot}
          titolo="Trovato su Google e su ChatGPT"
          testo="Sempre più persone chiedono a ChatGPT o a Google «chi mi rifà il bagno a…». Faccio in modo che esca il tuo nome, con servizi e zone giuste."
        >
          <div className="space-y-2 text-sm">
            <div className="flex justify-end">
              <p className="rounded-2xl rounded-br-sm bg-white/10 px-3.5 py-2 text-zinc-200">
                Chi mi rifà il bagno a Varese?
              </p>
            </div>
            <p className="mr-6 rounded-2xl rounded-bl-sm border border-white/10 px-3.5 py-2 text-zinc-400">
              Puoi contattare{' '}
              <span className="font-semibold text-lime-300">
                la tua impresa
              </span>
              , che lavora in zona…
            </p>
            <div className="pt-1">
              <Esempio />
            </div>
          </div>
        </Modulo>
        <Modulo
          icona={LuSmartphone}
          titolo="Un sito che fa chiamare"
          testo={
            <>
              Pagine chiare e veloci da telefono, con foto dei tuoi lavori e un
              preventivatore che dà una prima cifra in cambio del contatto. E
              vedo <strong className="text-white">cosa fa chi lo visita</strong>
              : dove clicca, come si muove, dove si ferma. Tengo il conto anche
              dei piccoli passi, come chi apre una foto o arriva in fondo alla
              pagina, e provo{' '}
              <strong className="text-white">
                due versioni a confronto (test A/B)
              </strong>{' '}
              di titoli e moduli: resta quella che porta più richieste.{' '}
              <em>Ogni modifica parte dai numeri, non da un’impressione.</em>
            </>
          }
        >
          <ol className="space-y-2 font-mono text-xs">
            {[
              ['Quante finestre?', '6'],
              ['Materiale?', 'PVC'],
              ['Dove?', 'il tuo paese'],
            ].map(([d, r], i) => (
              <li
                key={d}
                className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-2.5"
              >
                <span className="text-zinc-400">
                  <span className="text-zinc-600">{i + 1}</span> {d}
                </span>
                <span className="text-zinc-200">{r}</span>
              </li>
            ))}
            <li className="rounded-lg bg-lime-300 px-3 py-2.5 text-center font-semibold text-black">
              Vedi la stima →
            </li>
          </ol>
        </Modulo>
        <div className="flex flex-col gap-4 lg:col-span-2">
          <Modulo
            icona={LuWorkflow}
            titolo="Meno lavoro a mano"
            testo="Le richieste ti arrivano con tutto quello che serve (lavoro, zona, telefono) e finiscono in un elenco ordinato, con la loro fase. Niente contatti persi tra email e foglietti."
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {[
                ['344', 'contatti', 'text-white'],
                ['106', 'richieste gestite', 'text-white'],
                ['10', 'preventivi inviati', 'text-white'],
                ['3', 'lavori chiusi', 'text-lime-300'],
              ].map(([v, e, c]) => (
                <div key={e} className="rounded-lg bg-white/5 p-3">
                  <p
                    className={`font-mono text-2xl font-semibold tabular-nums ${c}`}
                  >
                    {v}
                  </p>
                  <p className="text-xs text-zinc-400">{e}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 font-mono text-xs text-zinc-500">
              Ristrutturazioni Saronno · marzo–novembre 2026 · dati reali
            </p>
          </Modulo>
          <SviluppoWeb />
        </div>
      </div>
      <Cta where="servizi" testo="Chiedimi da dove partire" className="mt-8" />
    </Container>
  )
}

export function SviluppoWeb() {
  const cose: [IconType, string][] = [
    [LuCode, 'Siti aziendali e landing page'],
    [LuShoppingCart, 'E-commerce e cataloghi online'],
    [LuLayoutDashboard, 'Piattaforme e aree riservate'],
    [LuWorkflow, 'Integrazioni e automazioni'],
  ]
  return (
    <div className={`flex-1 p-5 sm:p-6 ${panel}`}>
      <div>
        <h3 className="flex items-center gap-3 text-xl font-semibold text-white">
          <Icona icon={LuCode} />
          Sviluppo web su misura
        </h3>
        <p className="mt-3 text-base text-zinc-400">
          Dietro ogni campagna c’è codice scritto da me. Progetto e sviluppo
          anche{' '}
          <strong className="text-white">
            siti, e-commerce e piattaforme web
          </strong>{' '}
          con aree riservate, gestione dei contenuti e collegamenti ai tuoi
          strumenti.{' '}
          <em>Un unico referente, dall’analisi alla messa online.</em>{' '}
          <Link
            href="/#altri-progetti"
            className="font-semibold text-lime-300 underline-offset-4 hover:underline"
          >
            Vedi i progetti →
          </Link>
        </p>
      </div>
      <ul className="mt-5 grid gap-2 sm:grid-cols-2">
        {cose.map(([I, t]) => (
          <li
            key={t}
            className="flex items-center gap-3 rounded-xl bg-white/[0.04] px-4 py-3 text-sm text-zinc-200"
          >
            <I aria-hidden="true" className="h-4 w-4 flex-none text-lime-300" />
            {t}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Casi({
  intro = 'Imprese vere, numeri presi dai loro dati. Clicca per leggere com’è andata.',
  prenota = '/contatti', // landings pass '#modulo' so the visitor stays on the page
}: {
  intro?: string
  prenota?: string
}) {
  return (
    <Container className={sezione} id="casi-studio">
      <h2 className={h2}>Risultati, con nomi e numeri</h2>
      <p className={`${lead} max-w-2xl`}>{intro}</p>
      <div className="mt-8 space-y-4">
        {casi.map((c) => (
          <Link
            key={c.slug}
            href={`/casi-studio/${c.slug}`}
            className={`group grid gap-6 p-5 transition hover:border-lime-300/40 hover:bg-[#131418] sm:p-6 lg:grid-cols-[1fr_1.15fr] lg:items-center ${panel}`}
          >
            <div>
              <p className="font-mono text-xs text-zinc-500">
                {c.cliente} · {c.settore}
              </p>
              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                {c.titolo}
              </h3>
              <p className="mt-3 text-base text-zinc-400">{c.sintesi}</p>
              <span className="mt-5 inline-block text-sm font-semibold text-lime-300 group-hover:underline">
                Leggi il caso →
              </span>
            </div>
            <div className="grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-3">
              {c.numeri.map((n) => (
                <div
                  key={n.etichetta}
                  className="flex items-baseline gap-4 bg-[#0d0e11] p-4 sm:block"
                >
                  <p
                    className={`${num} w-28 flex-none text-2xl sm:w-auto sm:text-3xl`}
                  >
                    {n.valore}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{n.etichetta}</p>
                </div>
              ))}
            </div>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-lime-300/30 bg-lime-300/[0.06] p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-base text-zinc-300">
          Per conoscere i casi più nel dettaglio{' '}
          <strong className="text-white">
            ti mostro i numeri veri in chiamata
          </strong>
          .
        </p>
        <Link
          href={prenota}
          data-track="casi_prenota"
          className="inline-flex flex-none items-center justify-center gap-2 rounded-full bg-lime-300 px-5 py-2.5 text-base font-semibold text-black transition hover:bg-lime-200"
        >
          <LuPhoneCall aria-hidden="true" className="h-4 w-4" /> Prenota una
          telefonata
        </Link>
      </div>
      <details id="altri-progetti" className="group/altri mt-6 scroll-mt-24">
        <summary
          className={`flex cursor-pointer list-none items-center justify-center gap-2 p-4 text-base font-semibold text-white transition hover:border-lime-300/40 [&::-webkit-details-marker]:hidden ${panel}`}
        >
          <span className="group-open/altri:hidden">
            Mostra altri {altriProgetti.length} progetti
          </span>
          <span className="hidden group-open/altri:inline">
            Nascondi gli altri progetti
          </span>
          <span
            aria-hidden="true"
            className="transition group-open/altri:rotate-180"
          >
            ↓
          </span>
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {altriProgetti.map((p) => (
            <ProgettoCard key={p.nome} p={p} />
          ))}
        </div>
      </details>
    </Container>
  )
}

function ProgettoCard({ p }: { p: Progetto }) {
  const contenuto = (
    <>
      {!p.screenshot && (
        <div
          aria-hidden="true"
          className="relative flex aspect-[16/9] items-center justify-center overflow-hidden border-b border-white/10 bg-[linear-gradient(to_right,rgb(255_255_255/0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgb(255_255_255/0.05)_1px,transparent_1px)] bg-[size:28px_28px]"
        >
          <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-lime-300/10 text-lime-300 ring-1 ring-lime-300/25">
            <LuCode className="h-8 w-8" />
          </span>
        </div>
      )}
      {p.screenshot && (
        <div className="relative aspect-[16/9] overflow-hidden border-b border-white/10">
          <Image
            src={p.screenshot}
            alt={`Il sito di ${p.nome}`}
            fill
            sizes="(min-width: 1024px) 22rem, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="p-5">
        <h3 className="text-lg font-semibold text-white">{p.nome}</h3>
        <p className="font-mono text-xs text-zinc-500">{p.cosa}</p>
        <p className="mt-3 text-sm text-zinc-400">{p.fatto}</p>
        {p.numeri && (
          <div className="mt-4 space-y-2">
            {p.numeri.map((n) => (
              <p key={n.etichetta} className="flex items-baseline gap-3">
                <span className={`${num} w-20 flex-none text-xl`}>
                  {n.valore}
                </span>
                <span className="text-sm text-zinc-400">{n.etichetta}</span>
              </p>
            ))}
          </div>
        )}
        {p.sito && (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lime-300 group-hover:underline">
            Vedi il sito{' '}
            <LuExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
    </>
  )
  const stile = `group overflow-hidden ${panel}`
  return p.sito ? (
    <a
      href={p.sito}
      target="_blank"
      rel="noopener noreferrer"
      className={`${stile} transition hover:border-lime-300/40`}
    >
      {contenuto}
    </a>
  ) : (
    <div className={stile}>{contenuto}</div>
  )
}

export function ComeFunziona() {
  const icone = [LuPhoneCall, LuCalculator, LuRocket, LuFileText]
  const passi = [
    [
      'Una chiamata di 20 minuti',
      'Mi dici che lavori vuoi fare di più, in che zona e quanto vale per te un cliente nuovo.',
    ],
    [
      'Una stima prima di spendere',
      'Ti dico quante richieste aspettarti e quanto può costare ognuna nel tuo settore e nella tua zona.',
    ],
    [
      'Si parte in piccolo',
      'Preparo pagine e campagne e partiamo con un budget di prova. Se i numeri tengono, si cresce.',
    ],
    [
      'Un resoconto ogni mese',
      'Quante richieste, quanto sono costate, da dove sono arrivate. In parole semplici, senza grafici incomprensibili.',
    ],
  ]
  return (
    <Container id="come-funziona" className={sezione}>
      <h2 className={h2}>Come lavoriamo</h2>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {passi.map(([t, d], i) => (
          <li key={t} className={`relative p-5 ${panel}`}>
            <div className="flex items-center justify-between">
              <Icona icon={icone[i]} />
              <span className="font-mono text-sm text-zinc-500">0{i + 1}</span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">{t}</h3>
            <p className="mt-2 text-base text-zinc-400">{d}</p>
          </li>
        ))}
      </ol>
      <Cta
        where="come-funziona"
        testo="Fissiamo i 20 minuti"
        className="mt-8"
      />
    </Container>
  )
}

export function Costo() {
  const voci: [IconType, string, string][] = [
    [
      LuMegaphone,
      'Pubblicità',
      'La paghi direttamente a Google. Decidi tu quanto, e la puoi fermare quando vuoi.',
    ],
    [
      LuCalculator,
      'Stima per la tua zona',
      'Prima di partire, senza impegno: quante richieste aspettarti e a che costo.',
    ],
    [
      LuShieldCheck,
      'Garanzia di 60 giorni sulla stima',
      'Se nei primi 60 giorni arriva meno della metà delle richieste stimate, il mese dopo non lo paghi. Vale se spendi il budget concordato e richiami chi chiede entro 24 ore.',
    ],
    [
      LuMapPin,
      'Una sola impresa per zona',
      'Per ogni tipo di lavoro. 3 posti nel primo trimestre 2027.',
    ],
  ]
  return (
    <Container className={sezione} id="prezzo">
      <div className="grid gap-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-[#0b0c0f] p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className={h2}>
            Il numero che conta è quanto ti costa una richiesta
          </h2>
          <div className="mt-5 space-y-4 text-lg text-zinc-400">
            <p>
              <em>Un sito bello o tante visite non pagano le fatture.</em>{' '}
              Quello che ti serve sapere è{' '}
              <strong className="text-white">
                quanto spendi per ogni persona che ti chiede un preventivo
              </strong>
              , e quante di quelle diventano lavori.
            </p>
            <p>
              Ogni mese ti dico quante richieste sono arrivate, quanto è costata
              ognuna e quante sono diventate lavori. Per un’impresa di
              ristrutturazioni vicino a Saronno,{' '}
              <strong className="text-white">
                344 contatti in otto mesi e mezzo, a meno di 7 € l’uno
              </strong>
              , sono diventati 10 preventivi e 3 lavori chiusi. Quanto costa una
              richiesta nel tuo settore dipende da zona e concorrenza: te lo
              stimo prima di partire, e{' '}
              <Link
                href="/contatti"
                className="font-semibold text-lime-300 underline-offset-4 hover:underline"
              >
                in chiamata ti mostro i numeri veri dei miei clienti
              </Link>
              .
            </p>
          </div>
        </div>
        <div className="rounded-2xl border border-lime-300/30 bg-black/40 p-5 sm:p-7">
          <p className="text-sm text-zinc-400">Il mio lavoro</p>
          <p className="mt-1 flex items-baseline gap-2">
            <span className="text-base text-zinc-400">da</span>
            <span className={`${num} text-5xl sm:text-6xl`}>400 €</span>
            <span className="text-base text-zinc-400">al mese</span>
          </p>
          <p className="mt-2 text-sm text-zinc-400">
            Fino alle prime 3 imprese o al 31 marzo 2027, poi{' '}
            <strong className="text-white">500 €</strong> per i nuovi.
          </p>
          <dl className="mt-5 space-y-4 border-t border-white/10 pt-5">
            {voci.map(([I, t, d]) => (
              <div key={t}>
                <dt className="flex items-center gap-2 text-sm font-semibold text-white">
                  <I aria-hidden="true" className="h-4 w-4 text-lime-300" />
                  {t}
                </dt>
                <dd className="mt-1 text-sm text-zinc-400">{d}</dd>
              </div>
            ))}
          </dl>
          <WhatsAppButton where="costo" className="mt-6 w-full">
            Chiedimi la stima per la tua zona
          </WhatsAppButton>
        </div>
      </div>
      <Pacchetti className="mt-6" />
    </Container>
  )
}

// The three packages from the "Piano rifo-dev edilizia" (Dec 2026). Ads are always paid to Google, apart.
const pacchetti: [string, string, string, string][] = [
  ['Mese per mese', '1.300 €', 'alla firma', 'Avvio 900 € più il primo mese da 400 €. Poi 400 € al mese.'],
  ['3 mesi anticipati', '1.800 €', 'alla firma', 'Avvio compreso: risparmi 300 €. Poi 400 € al mese.'],
  ['6 mesi anticipati', '2.400 €', 'alla firma', 'Avvio regalato: risparmi 900 €. Poi 400 € al mese.'],
]

export function Pacchetti({ className = '' }: { className?: string }) {
  return (
    <div className={className}>
      <ul className="grid gap-4 md:grid-cols-3">
        {pacchetti.map(([t, prezzo, quando, d], i) => (
          <li
            key={t}
            className={`p-5 sm:p-6 ${i === 1 ? 'rounded-2xl border border-lime-300/40 bg-[#0e0f12]' : panel}`}
          >
            <h3 className="text-lg font-semibold text-white">{t}</h3>
            <p className="mt-3 flex items-baseline gap-2">
              <span className={`${num} text-4xl`}>{prezzo}</span>
              <span className="text-sm text-zinc-400">{quando}</span>
            </p>
            <p className="mt-3 text-sm text-zinc-400">{d}</p>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-zinc-400">
        La pubblicità è sempre a parte: la paghi direttamente a Google. Dopo i
        mesi anticipati si continua mese per mese. Prezzi validi fino alle prime
        3 imprese o al 31 marzo 2027; poi il canone sale a 500 € per i nuovi e i
        pacchetti diventano 1.400 €, 2.100 € e 3.000 €. Chi entra prima tiene
        400 € al mese per 12 mesi.
      </p>
    </div>
  )
}

// Road-sign style notice: national exclusivity in solar and energy.
export function CartelloEsclusiva({ className = '' }: { className?: string }) {
  return (
    <div
      role="note"
      className={`flex items-center gap-4 rounded-2xl border-2 border-red-500/60 bg-[#170c0e] p-4 sm:gap-5 sm:p-5 ${className}`}
    >
      <svg
        viewBox="0 0 64 58"
        aria-hidden="true"
        className="h-12 w-14 flex-none sm:h-14 sm:w-16"
      >
        <path
          d="M32 5 59 53H5Z"
          fill="#fff"
          stroke="#dc2626"
          strokeWidth="7"
          strokeLinejoin="round"
        />
        <path
          d="M32 22v15"
          stroke="#111"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <circle cx="32" cy="45" r="3.2" fill="#111" />
      </svg>
      <div>
        <p className="text-base font-semibold text-white sm:text-lg">
          Fotovoltaico ed energia: ho un’esclusiva nazionale
        </p>
        <p className="mt-0.5 text-sm text-zinc-300 sm:text-base">
          In tutta Italia lavoro con un solo cliente di questo settore:{' '}
          <strong className="text-white">
            non prendo altre imprese di fotovoltaico, energia e impianti
            elettrici
          </strong>
          .
        </p>
      </div>
    </div>
  )
}

export function Esclusiva({ className = 'mt-8' }: { className?: string }) {
  return (
    <Container className={className}>
      <CartelloEsclusiva />
    </Container>
  )
}

export function Segnaposto({
  testo,
  className = '',
}: {
  testo: string
  className?: string
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-6 text-center text-sm text-zinc-500 ${className}`}
    >
      {testo}
    </div>
  )
}

export function ChiSono() {
  return (
    <Container className={sezione} id="chi-sono">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Image
          src={fotoMarco}
          alt="Marco Riformato"
          sizes="(min-width: 1024px) 24rem, 80vw"
          className="mx-auto aspect-4/5 w-full max-w-sm rounded-2xl border border-white/10 object-cover object-top"
        />
        <div>
          <h2 className={h2}>Parli sempre con chi fa il lavoro</h2>
          <div className="mt-5 space-y-4 text-lg text-zinc-400">
            <p>
              Sono Marco Riformato.{' '}
              <strong className="text-white">
                Costruisco io i siti, imposto io le campagne e leggo io i numeri
              </strong>{' '}
              ogni settimana.{' '}
              <em>
                Niente agenzia, niente commerciale che promette e poi sparisce.
              </em>
            </p>
            <p>
              Sono anche sviluppatore web: oltre ai siti per le imprese ho
              realizzato e-commerce, piattaforme con votazioni online e{' '}
              <Link
                href="/strumento-ai"
                className="font-semibold text-lime-300 underline-offset-4 hover:underline"
              >
                strumenti di intelligenza artificiale
              </Link>{' '}
              su misura.
            </p>
            <p>
              Lavoro dall&apos;Isola d&apos;Elba con imprese in tutta Italia, da
              Firenze alla provincia di Varese. Ci sentiamo su WhatsApp o al
              telefono, quando serve anche in videochiamata.
            </p>
          </div>
          <Cta
            where="chi-sono"
            testo="Scrivimi, ti rispondo io"
            className="mt-7"
          />
        </div>
      </div>
    </Container>
  )
}

export const faq = [
  {
    q: 'Quanto costa?',
    a: 'Ci sono due voci: il mio lavoro, 400 € al mese più un avvio di 900 € che è compreso se paghi tre mesi anticipati (1.800 €) e regalato con sei (2.400 €), e il budget pubblicitario, che paghi direttamente a Google. Prima di partire ti do una stima di quante richieste aspettarti e a che costo, così decidi coi numeri.',
  },
  {
    q: 'E se le richieste non arrivano?',
    a: 'C’è una garanzia sulla stima: se nei primi 60 giorni arriva meno della metà delle richieste stimate, il mese dopo non lo paghi e continuo finché non ci arriviamo. Vale se spendi in pubblicità il budget concordato e richiami chi chiede entro 24 ore.',
  },
  {
    q: 'In quanto tempo arrivano le prime richieste?',
    a: 'Con le campagne Google le prime richieste arrivano di solito nelle prime settimane. Farsi trovare su Google senza pubblicità e su ChatGPT richiede qualche mese, ma poi lavora da solo.',
  },
  {
    q: 'Devo rifare il sito?',
    a: 'Non per forza. Se il tuo sito è veloce e chiaro si parte da lì. Altrimenti aggiungo pagine dedicate o un preventivatore, e il resto lo sistemiamo con calma.',
  },
  {
    q: 'Cosa intendi per richiesta vera?',
    a: 'Una persona che lascia nome e numero per un lavoro nella tua zona. Clic, visite e telefonate a vuoto non li conto come richieste.',
  },
  {
    q: 'Lavori anche lontano dall’Elba?',
    a: 'Sì, lavoro a distanza con imprese in tutta Italia. Ci sentiamo su WhatsApp, al telefono o in videochiamata.',
  },
  {
    q: 'Lavori con imprese di fotovoltaico o impianti elettrici?',
    a: 'No: in fotovoltaico ed energia ho un’esclusiva nazionale con un solo cliente, quindi non prendo altre imprese del settore.',
  },
]

export function Faq({
  items = faq,
  whatsapp = true, // landings keep a single CTA: no WhatsApp here
}: {
  items?: { q: string; a: string }[]
  whatsapp?: boolean
}) {
  return (
    <Container id="faq" className={sezione}>
      <div className="grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className={h2}>Domande frequenti</h2>
          {whatsapp && (
            <>
              <p className="mt-4 text-base text-zinc-400">
                Non trovi la tua domanda?
              </p>
              <WhatsAppButton where="faq" className="mt-3">
                Chiedimelo su WhatsApp
              </WhatsAppButton>
            </>
          )}
        </div>
        <div className="divide-y divide-white/10 border-y border-white/10">
          {items.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-white">
                <h3>{f.q}</h3>
                <span
                  aria-hidden="true"
                  className="font-mono text-xl text-lime-300 transition group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-base text-zinc-400">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </Container>
  )
}

export function Contatti({ source = 'home' }: { source?: string }) {
  return (
    <Container className={sezione} id="contatti">
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className={h2}>Raccontami la tua impresa</h2>
          <p className={lead}>
            Lascia il numero: ti richiamo io e ti dico, numeri alla mano, se e
            come posso portarti richieste.
          </p>
          <dl className="mt-6 grid grid-cols-2 gap-2">
            {[
              ['344', 'contatti da Google in otto mesi e mezzo'],
              ['~15 €', 'di lavori chiusi per ogni euro di pubblicità'],
              ['+1.600%', 'apparizioni nelle risposte AI di Google'],
              ['+440%', 'clic da Google senza pubblicità'],
            ].map(([v, e]) => (
              <div key={e} className={`px-4 py-3 ${panel}`}>
                <dd className={`${num} text-2xl`}>{v}</dd>
                <dt className="mt-1 text-xs text-zinc-400">{e}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative rounded-2xl border border-white/10 bg-zinc-900 p-5 sm:p-6">
          <ContactForm source={source} />
        </div>
      </div>
    </Container>
  )
}

export function ScreenshotCaso({ src, alt }: { src?: string; alt: string }) {
  if (!src) return null
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={750}
      sizes="(min-width: 1024px) 48rem, 100vw"
      className="h-auto w-full rounded-2xl border border-white/10"
    />
  )
}
