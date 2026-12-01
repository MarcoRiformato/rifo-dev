// Page sections. A future landing (per campaign or sector) is a new page.tsx that
// composes these with its own headline, e.g. <Hero title="..." /> <Casi /> <Contatti source="landing-serramenti" />.
import Link from 'next/link'
import Image from 'next/image'

import { Container } from '@/components/Container'
import { ContactForm } from '@/components/ContactForm'
import { WhatsAppButton } from '@/components/WhatsApp'
import { casi } from '@/lib/casi'
import { WHATSAPP_DISPLAY } from '@/lib/site'

const h2 = 'text-3xl font-bold tracking-tight text-zinc-800 sm:text-4xl dark:text-zinc-100'
const lead = 'mt-4 text-lg text-zinc-600 dark:text-zinc-400'

export function Hero({
  title = 'Ti porto richieste di preventivo vere, a un costo chiaro.',
  intro = 'Lavoro con imprese di serramenti, ristrutturazioni, edilizia, cucine e bagni. Faccio in modo che chi cerca i tuoi lavori su Google e su ChatGPT trovi te e ti chieda un preventivo. Ogni mese sai quante richieste sono arrivate e quanto ti è costata ognuna.',
}: {
  title?: string
  intro?: string
}) {
  return (
    <Container className="mt-9">
      <div className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-tight text-zinc-800 sm:text-6xl dark:text-zinc-100">
          {title}
        </h1>
        <p className="mt-6 text-lg text-zinc-600 sm:text-xl dark:text-zinc-400">{intro}</p>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <WhatsAppButton where="hero" />
          <Link
            href="#contatti"
            className="text-center text-base font-semibold text-zinc-800 underline-offset-4 hover:underline dark:text-zinc-200"
          >
            Oppure lascia il numero, ti richiamo
          </Link>
        </div>
        <p className="mt-8 border-l-2 border-teal-500 pl-4 text-base text-zinc-700 dark:text-zinc-300">
          Per un installatore toscano: <strong>23 richieste vere in un mese</strong>, a{' '}
          <strong>32–37 € l&apos;una</strong>.{' '}
          <Link href="/casi-studio/ecoefficiency" className="text-teal-600 underline-offset-4 hover:underline dark:text-teal-400">
            Guarda come
          </Link>
        </p>
      </div>
    </Container>
  )
}

export function Problemi() {
  const items = [
    'Hai speso in pubblicità e non sai quante telefonate ti ha portato davvero.',
    'Il sito c’è, ma da lì non ti scrive quasi nessuno.',
    'Chi cerca “infissi” o “rifare il bagno” col nome del tuo paese trova i concorrenti.',
    'I contatti arrivano a ondate: un mese pieno, poi il vuoto.',
  ]
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="max-w-3xl">
        <h2 className={h2}>Ti suona familiare?</h2>
        <ul className="mt-8 space-y-4">
          {items.map((t) => (
            <li key={t} className="flex gap-3 text-lg text-zinc-700 dark:text-zinc-300">
              <span aria-hidden="true" className="mt-2.5 h-2 w-2 flex-none rounded-full bg-teal-500" />
              {t}
            </li>
          ))}
        </ul>
        <p className={lead}>
          Il problema quasi mai è il tuo lavoro. È che chi ti cercherebbe non ti trova, o ti trova e
          non ha un motivo semplice per chiederti un preventivo subito.
        </p>
      </div>
    </Container>
  )
}

const servizi = [
  {
    titolo: 'Richieste da Google',
    testo:
      'Campagne Google che si accendono solo quando qualcuno nella tua zona cerca i lavori che fai. Niente curiosi da tutta Italia, niente cercatori di lavoro: conto solo chi lascia nome e numero.',
  },
  {
    titolo: 'Trovato su Google e su ChatGPT',
    testo:
      'Sempre più persone chiedono a ChatGPT o a Google «chi mi rifà il bagno a…». Faccio in modo che esca il tuo nome, con indirizzo, servizi e zone giuste.',
  },
  {
    titolo: 'Un sito che fa chiamare',
    testo:
      'Pagine chiare e veloci da telefono, con foto dei tuoi lavori e un preventivatore che dà una prima cifra in cambio del contatto. Chi è pronto ti scrive subito.',
  },
  {
    titolo: 'Meno lavoro a mano',
    testo:
      'Le richieste ti arrivano con tutto quello che serve (lavoro, zona, telefono) e finiscono in un elenco ordinato. Niente contatti persi tra email e foglietti.',
  },
]

export function Servizi() {
  return (
    <Container className="mt-24 sm:mt-32" id="servizi">
      <h2 className={h2}>Cosa faccio per te</h2>
      <p className={`${lead} max-w-2xl`}>
        Quattro cose, tutte con lo stesso scopo: più richieste di preventivo, a un costo che conosci.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {servizi.map((s) => (
          <div
            key={s.titolo}
            className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/60"
          >
            <h3 className="text-xl font-semibold text-zinc-800 dark:text-zinc-100">{s.titolo}</h3>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">{s.testo}</p>
          </div>
        ))}
      </div>
    </Container>
  )
}

export function Casi({
  intro = 'Imprese vere, numeri presi dai loro dati. Clicca per leggere com’è andata.',
}: {
  intro?: string
}) {
  return (
    <Container className="mt-24 sm:mt-32" id="casi-studio">
      <h2 className={h2}>Risultati, con nomi e numeri</h2>
      <p className={`${lead} max-w-2xl`}>{intro}</p>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {casi.map((c) => (
          <Link
            key={c.slug}
            href={`/casi-studio/${c.slug}`}
            className="group flex flex-col rounded-2xl border border-zinc-200 p-6 transition hover:border-teal-500 hover:shadow-lg dark:border-zinc-700/60"
          >
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              <span className="font-semibold text-zinc-800 dark:text-zinc-100">{c.cliente}</span> ·{' '}
              {c.settore}
            </p>
            <h3 className="mt-3 text-xl font-semibold text-zinc-800 dark:text-zinc-100">{c.titolo}</h3>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {c.numeri.slice(0, 2).map((n) => (
                <p key={n.etichetta}>
                  <span className="block text-2xl font-bold text-teal-600 dark:text-teal-400">{n.valore}</span>
                  <span className="block text-sm text-zinc-600 dark:text-zinc-400">{n.etichetta}</span>
                </p>
              ))}
            </div>
            <span className="mt-auto pt-6 text-sm font-semibold text-teal-600 group-hover:underline dark:text-teal-400">
              Leggi il caso →
            </span>
          </Link>
        ))}
      </div>
    </Container>
  )
}

export function ComeFunziona() {
  const passi = [
    ['Una chiamata di 20 minuti', 'Mi dici che lavori vuoi fare di più, in che zona e quanto vale per te un cliente nuovo.'],
    ['Una stima prima di spendere', 'Ti dico quante richieste aspettarti e quanto può costare ognuna nel tuo settore e nella tua zona.'],
    ['Si parte in piccolo', 'Preparo pagine e campagne e partiamo con un budget di prova. Se i numeri tengono, si cresce.'],
    ['Un resoconto ogni mese', 'Quante richieste, quanto sono costate, da dove sono arrivate. In parole semplici, senza grafici incomprensibili.'],
  ]
  return (
    <Container className="mt-24 sm:mt-32">
      <h2 className={h2}>Come lavoriamo</h2>
      <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {passi.map(([t, d], i) => (
          <li key={t}>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-500 text-lg font-bold text-white">
              {i + 1}
            </span>
            <h3 className="mt-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">{t}</h3>
            <p className="mt-2 text-base text-zinc-600 dark:text-zinc-400">{d}</p>
          </li>
        ))}
      </ol>
    </Container>
  )
}

export function Costo() {
  return (
    <Container className="mt-24 sm:mt-32">
      <div className="rounded-3xl bg-zinc-900 px-6 py-12 sm:px-12 dark:bg-zinc-800">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Il numero che conta è quanto ti costa una richiesta
        </h2>
        <div className="mt-6 max-w-3xl space-y-4 text-lg text-zinc-300">
          <p>
            Un sito bello o tante visite non pagano le fatture. Quello che ti serve sapere è quanto
            spendi per ogni persona che ti chiede un preventivo, e quante di quelle diventano lavori.
          </p>
          <p>
            Per un installatore di fotovoltaico in Toscana oggi è tra 32 e 37 € a richiesta, su
            preventivi da oltre 10.000 € in media. Per un’impresa di ristrutturazioni vicino a Saronno,
            115 richieste in sei mesi sono diventate tre lavori chiusi e sette preventivi aperti. Per serramenti, bagni e ristrutturazioni dipende da zona e
            concorrenza: te lo stimo prima di partire, così decidi con i numeri davanti.
          </p>
        </div>
        <WhatsAppButton where="costo" className="mt-8">
          Chiedimi la stima per la tua zona
        </WhatsAppButton>
      </div>
    </Container>
  )
}

export function Esclusiva() {
  return (
    <Container className="mt-16">
      <div className="max-w-3xl rounded-2xl border-2 border-amber-400/70 bg-amber-50 p-6 dark:border-amber-500/40 dark:bg-amber-950/20">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">
          Energia, fotovoltaico ed elettrico: lavoro in esclusiva
        </h2>
        <p className="mt-2 text-base text-zinc-700 dark:text-zinc-300">
          In questi settori lavoro con un solo cliente e non prendo altre imprese.
        </p>
      </div>
    </Container>
  )
}

export function Segnaposto({ testo, className = '' }: { testo: string; className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl border-2 border-dashed border-zinc-300 bg-zinc-50 p-6 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:bg-zinc-800/50 ${className}`}
    >
      {testo}
    </div>
  )
}

export function ChiSono() {
  return (
    <Container className="mt-24 sm:mt-32" id="chi-sono">
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className={h2}>Parli sempre con chi fa il lavoro</h2>
          <div className="mt-6 space-y-4 text-lg text-zinc-600 dark:text-zinc-400">
            <p>
              Sono Marco Riformato. Costruisco io i siti, imposto io le campagne e leggo io i numeri
              ogni settimana. Niente agenzia, niente commerciale che promette e poi sparisce.
            </p>
            <p>
              Lavoro dall&apos;Isola d&apos;Elba con imprese in tutta Italia, da Firenze alla provincia
              di Varese. Ci sentiamo su WhatsApp o al telefono, quando serve anche in videochiamata.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <Segnaposto testo="Foto: io al lavoro (segnaposto)" className="aspect-4/5" />
          <Segnaposto testo="Foto: riunione con un cliente (segnaposto)" className="mt-8 aspect-4/5" />
        </div>
      </div>
    </Container>
  )
}

export const faq = [
  {
    q: 'Quanto costa?',
    a: 'Ci sono due voci: il mio lavoro, da 400 € al mese, e il budget pubblicitario, che paghi direttamente a Google. Prima di partire ti do una stima di quante richieste aspettarti e a che costo, così decidi coi numeri.',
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
    a: 'No: in energia, fotovoltaico ed elettrico lavoro in esclusiva con un solo cliente.',
  },
]

export function Faq({ items = faq }: { items?: { q: string; a: string }[] }) {
  return (
    <Container className="mt-24 sm:mt-32">
      <h2 className={h2}>Domande frequenti</h2>
      <div className="mt-10 max-w-3xl divide-y divide-zinc-200 dark:divide-zinc-700/60">
        {items.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-zinc-800 dark:text-zinc-100">
              <h3>{f.q}</h3>
              <span aria-hidden="true" className="text-2xl text-teal-500 transition group-open:rotate-45">
                +
              </span>
            </summary>
            <p className="mt-3 text-base text-zinc-600 dark:text-zinc-400">{f.a}</p>
          </details>
        ))}
      </div>
    </Container>
  )
}

export function Contatti({ source = 'home' }: { source?: string }) {
  return (
    <Container className="mt-24 sm:mt-32" id="contatti">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className={h2}>Raccontami la tua impresa</h2>
          <p className={lead}>
            Scrivimi su WhatsApp o lascia il numero. Ti richiamo io e ti dico, numeri alla mano, se e
            come posso portarti richieste.
          </p>
          <WhatsAppButton where={`contatti-${source}`} className="mt-8" />
          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">WhatsApp: {WHATSAPP_DISPLAY}</p>
        </div>
        <div className="relative rounded-2xl border border-zinc-200 p-6 sm:p-8 dark:border-zinc-700/60">
          <ContactForm source={source} />
        </div>
      </div>
    </Container>
  )
}

export function ScreenshotCaso({ src, alt }: { src?: string; alt: string }) {
  return src ? (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={750}
      sizes="(min-width: 1024px) 48rem, 100vw"
      className="h-auto w-full rounded-2xl border border-zinc-200 dark:border-zinc-700/60"
    />
  ) : (
    <Segnaposto testo={`Screenshot dei risultati (segnaposto): ${alt}`} className="aspect-video" />
  )
}
