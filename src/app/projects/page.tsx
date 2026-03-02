import { type Metadata } from 'next'
import Image from 'next/image'

import { Card } from '@/components/Card'
import { SimpleLayout } from '@/components/SimpleLayout'
import logoForum from '@/images/logos/forum_logo.webp'
import logoFlexicare from '@/images/logos/flexicare.webp'
import logoPhoops from '@/images/logos/phoops_srl_logo.webp'
import logoTecnoconference from '@/images/logos/tecnoconference_logo.webp'
import { FaGlobe, FaGithub, FaSeedling, FaHome, FaCalendarAlt, FaShoppingCart, FaSearch, FaBalanceScale, FaUniversity, FaCity } from 'react-icons/fa'

interface ProjectLink {
  href: string
  label: string
  icon: React.ComponentType<{ className?: string }>
}

interface Project {
  name: string
  title: string
  description: string
  tags: string[]
  year: string
  whatIDid: string[]
  outcome?: string
  stack: string[]
  featured?: boolean
  links: ProjectLink[]
  logo?: string | { src: string }
  icon?: React.ComponentType<{ className?: string }>
}

const projects: Project[] = [
  // ─── 1. Fattoria Bonaparte ───────────────────────────────────────────────
  {
    name: 'Fattoria Bonaparte',
    title: 'Realizzazione sito + SEO Programmatica',
    description:
      'Fattoria Bonaparte è un\'azienda agrituristica e vinicola sull\'Isola d\'Elba. Non aveva presenza online né visibilità organica. Ho costruito il sito da zero e progettato un\'architettura SEO completa attorno ad esso.\n\nIl cuore del progetto è stata una campagna di SEO programmatica: ho generato e strutturato oltre 300 pagine mirate che coprono varietà di vini, prodotti agricoli e landing page geolocalizzate, tutte collegate in un\'architettura interna coerente e completamente scansionabile.\n\nHo gestito anche una strategia completa di Local SEO e ottimizzazione di Google My Business, puntando a ricerche specifiche per il turismo elbano e le query legate all\'agriturismo.',
    tags: ['SEO', 'Sviluppo Web'],
    year: '2025',
    whatIDid: [
      'Realizzazione completa del sito da zero',
      'SEO Programmatica: oltre 300 pagine mirate generate e strutturate',
      'Architettura di link interni coerente e completamente scansionabile',
      'Local SEO + ottimizzazione Google My Business',
      'Monitoraggio SEO continuo con rank tracker sviluppato su misura',
    ],
    outcome: 'Crescita organica misurabile nelle ricerche locali e regionali entro poche settimane dal lancio.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
      { href: 'https://www.elba-fattoriabonaparte.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/FattoriaBonaparte', label: 'GitHub', icon: FaGithub },
    ],
    icon: FaSeedling,
  },

  // ─── 2. Ristrutturazioni Saronno ────────────────────────────────────────
  {
    name: 'Ristrutturazioni Saronno',
    title: 'Realizzazione sito + pSEO + Local SEO',
    description:
      'Un\'impresa di ristrutturazioni edilizie operante nell\'area di Saronno aveva bisogno di un sito con forte visibilità locale. Ho realizzato il sito e implementato un\'architettura di SEO programmatica e Local SEO per intercettare le ricerche per servizio + zona geografica su tutto il territorio di intervento.\n\nHo curato in dettaglio l\'architettura dei link interni per garantire la piena scansionabilità del sito, costruendo una struttura solida fin dalla prima versione online.\n\nHo inoltre sviluppato un\'applicazione Rank Tracker personalizzata per monitorare autonomamente i movimenti SEO locali e le variazioni SERP per le campagne di questo cliente.',
    tags: ['SEO', 'Sviluppo Web'],
    year: '2026',
    whatIDid: [
      'Realizzazione completa del sito con architettura pSEO e Local SEO',
      'Architettura di link interni curata per garantire piena scansionabilità',
      'Sviluppo di un Rank Tracker personalizzato per il monitoraggio SERP continuativo',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
      { href: 'https://www.ristrutturazioniSaronno.it/', label: 'Visita sito', icon: FaGlobe },
    ],
    icon: FaHome,
  },

  // ─── 3. JDEvents ────────────────────────────────────────────────────────
  {
    name: 'JDEvents',
    title: 'Dal Salvataggio del Dominio al Redesign Completo',
    description:
      'JDEvents è una società di produzione eventi con sede a Firenze — allestimenti, audio, luci e scenografia per matrimoni di lusso ed eventi corporate in Toscana.\n\nIl progetto è iniziato come emergenza: il sito era stato colpito da un attacco grave che rischiava di compromettere l\'intero dominio e la presenza online del cliente. Sono intervenuto immediatamente — ho contenuto l\'attacco, messo in sicurezza il dominio tramite redirect strategici e mantenuto la brand presence attiva con una pagina placeholder pulita, evitando che Google penalizzasse o deindicizzasse il sito durante la crisi.\n\nUna volta stabilizzata la situazione, il cliente ha deciso di affidarmi l\'intero redesign. Sto attualmente costruendo la nuova versione del sito da zero: architettura frontend avanzata con animazioni complesse, dynamic masking, effetti visivi custom e transizioni fluide realizzate con GSAP e Framer Motion.\n\nJDEvents è il mio cliente più importante fuori dalla rete di conoscenze personali — un rapporto professionale costruito sulla fiducia guadagnata sul campo, partito da una situazione di crisi e trasformato in una collaborazione continuativa.',
    tags: ['Sviluppo Web', 'Crisis Recovery', 'Frontend'],
    year: '2026',
    featured: true,
    whatIDid: [
      'Gestione crisi: contenimento attacco, messa in sicurezza del dominio',
      'Redirect strategici per preservare ranking e presenza Google',
      'Placeholder brandizzato per mantenere la continuità online durante il rebuild',
      'Redesign completo in corso: animazioni avanzate, dynamic masking, effetti visivi custom',
    ],
    outcome: 'Progetto attualmente in fase di sviluppo attivo.',
    stack: ['Next.js', 'TypeScript', 'GSAP', 'Framer Motion', 'Tailwind CSS'],
    links: [
      { href: 'https://jdeventsrl.com/', label: 'Visita sito', icon: FaGlobe },
    ],
    icon: FaCalendarAlt,
  },

  // ─── 4. Forum Giovani Elba ───────────────────────────────────────────────
  {
    name: 'Forum Giovani Elba',
    title: 'CMS personalizzato, sistema di voto, bacheca lavoro',
    description:
      'Un\'organizzazione giovanile sull\'Isola d\'Elba aveva bisogno di una piattaforma digitale completa — non un template, un sistema vero. Ho costruito un CMS personalizzato da zero, con architetture CRUD per articoli e documenti, un modulo sicuro per sondaggi ed elezioni, e un\'interfaccia di amministrazione pensata per utenti non tecnici.\n\nIl sistema elettorale ha gestito oltre 400 votanti reali per una votazione ufficiale. Il sistema è stato progettato per gestire invii concorrenti senza problemi di integrità dei dati.\n\nLa piattaforma è stata poi estesa due volte: prima con una bacheca lavoro dedicata, poi con un sistema di matching tra candidati e datori di lavoro locali.',
    tags: ['Sviluppo Web', 'CMS Personalizzato'],
    year: '2023 – in corso',
    whatIDid: [
      'CMS personalizzato costruito da zero (nessuna soluzione preconfezionata)',
      'CRUD completo per articoli, documenti e media',
      'Sistema di sondaggi ed elezioni sicuro e scalabile (400+ votanti reali)',
      'Bacheca lavoro con sistema di matching candidati',
      'Sistema multi-ruolo per amministratori non tecnici',
    ],
    stack: ['Laravel', 'Vue 3', 'MySQL', 'Tailwind CSS'],
    links: [
      { href: 'https://forumgiovanielba.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/ForumGiovanile', label: 'GitHub', icon: FaGithub },
    ],
    logo: logoForum,
  },

  // ─── 5. Phoops ──────────────────────────────────────────────────────────
  {
    name: 'Phoops',
    title: 'App web e mobile per il settore pubblico italiano',
    description:
      'Due anni come analista programmatore presso Phoops, società software che lavora direttamente con comuni e istituzioni regionali italiane.\n\nHo progettato e sviluppato applicazioni web per la gestione della sosta e piattaforme di cittadinanza attiva deployate a Firenze e Arezzo, usate quotidianamente da migliaia di persone. Ho lavorato anche su app Android e iOS per la cittadinanza attiva in cinque città: Firenze, Arezzo, Catania, Potenza e Wolfsburg (Germania), utilizzando framework cross-platform.\n\nVers la fine del mio percorso ho integrato un sistema di reportistica per il sistema sanitario regionale della Toscana, commissionato direttamente dalla Regione. Ho inoltre creato e gestito microservizi su più progetti e fornito supporto tecnico per l\'infrastruttura sanitaria utilizzata da Regione Toscana.',
    tags: ['Sviluppo Web', 'Mobile', 'Enterprise'],
    year: '2023 – 2025',
    whatIDid: [
      'App web per gestione della sosta e cittadinanza attiva (Firenze, Arezzo)',
      'App mobile cross-platform per 5 città in Italia + Germania',
      'Architettura a microservizi backend',
      'Integrazione sistema di reportistica per la sanità di Regione Toscana',
      'Supporto tecnico per l\'infrastruttura sanitaria regionale',
    ],
    stack: ['Vue 3', 'NativeScript', 'Java Spring', 'Python', 'Flask', 'REST API', 'Docker', 'Elasticsearch', 'Kibana', 'MySQL'],
    links: [],
    logo: logoPhoops,
  },

  // ─── 6. JDOutlet ────────────────────────────────────────────────────────
  {
    name: 'JDOutlet',
    title: 'Piattaforma e-commerce personalizzata',
    description:
      'Un outlet specializzato in materiali usati e ricondizionati aveva bisogno di una piattaforma e-commerce su misura — la natura dell\'inventario rendeva le soluzioni standard poco adatte. Ho realizzato un\'esperienza d\'acquisto snella con un sistema di visualizzazione del catalogo progettato per uno stock irregolare e non ripetibile.',
    tags: ['Sviluppo Web', 'E-commerce'],
    year: '2025',
    whatIDid: [
      'E-commerce personalizzato per inventario irregolare e non ripetibile',
      'UX di navigazione e listing prodotti ottimizzata',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    links: [
      { href: 'https://jdshop-nze6xbnl.on-forge.com/shop', label: 'Visita sito', icon: FaGlobe },
    ],
    icon: FaShoppingCart,
  },

  // ─── 7. Rank Tracker ────────────────────────────────────────────────────
  {
    name: 'Rank Tracker',
    title: 'Strumento personalizzato di monitoraggio Local SEO',
    description:
      'Ho realizzato un\'applicazione standalone per monitorare autonomamente i movimenti SEO locali e le variazioni SERP nelle campagne dei clienti. Lo strumento elimina la necessità di controlli manuali del posizionamento, traccia i cambiamenti nel tempo e segnala le variazioni di ranking per keyword mirate in aree geografiche specifiche.\n\nNato per uso interno, è ora utilizzato nelle campagne SEO di più clienti.',
    tags: ['Tooling', 'SEO'],
    year: '2026',
    whatIDid: [
      'Monitoraggio autonomo del posizionamento nelle campagne Local SEO',
      'Tracciamento delle variazioni di posizione nel tempo per keyword mirate',
      'Monitoraggio SERP geografico per cliente',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
    links: [],
    icon: FaSearch,
  },

  // ─── 8. Tecnoconference ──────────────────────────────────────────────────
  {
    name: 'Tecnoconference',
    title: 'Sistema di gestione magazzino multi-sede',
    description:
      'Ho sviluppato uno strumento interno per un\'azienda di attrezzature per conferenze per gestire e visualizzare l\'inventario su tre sedi: Milano, Firenze e Roma. Lo strumento integra dati da più fonti e database, sincronizzando i dati di stock in tempo reale tra i reparti — amministrazione, commerciale, magazzino e IT — da un\'unica interfaccia.',
    tags: ['Sviluppo Web', 'Enterprise'],
    year: '2022 – 2023',
    whatIDid: [
      'Vista unificata dell\'inventario su tre sedi (Milano, Firenze, Roma)',
      'Integrazione dati multi-sorgente e sincronizzazione in tempo reale',
      'Accesso cross-dipartimentale per amministrazione, commerciale, magazzino e IT',
    ],
    stack: ['PHP', 'Laravel', 'Vue 3', 'MySQL'],
    links: [],
    logo: logoTecnoconference,
  },

  // ─── 9. Flexicare Italia ────────────────────────────────────────────────
  {
    name: 'Flexicare Italia',
    title: 'Landing page ad alta conversione',
    description:
      'Landing page ottimizzata per le performance per una startup emergente che entra nel mercato italiano. Realizzata con vincoli di progetto stringenti, con focus sulla tasso di conversione e sulla velocità di caricamento.',
    tags: ['Sviluppo Web', 'Landing Page'],
    year: '2025',
    whatIDid: [
      'Realizzazione di landing page ottimizzata per le performance',
      'Focus su conversione e velocità di caricamento con vincoli di progetto stretti',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    links: [
      { href: 'https://www.flexicareitalia.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/SaluteFlessibile', label: 'GitHub', icon: FaGithub },
    ],
    logo: logoFlexicare,
  },

  // ─── 10. Law Firm Website ───────────────────────────────────────────────
  {
    name: 'Avvocato Giuseppe Inglese',
    title: 'Sito per studio legale',
    description:
      'Presenza web completa per uno studio legale genovese. Ho realizzato un sistema di gestione degli articoli per la pubblicazione di contenuti legali e strumenti di coinvolgimento dei clienti. Online su avvocatogiuseppeinglese.it.',
    tags: ['Sviluppo Web'],
    year: '2024',
    whatIDid: [
      'Realizzazione completa del sito dello studio legale',
      'Sistema di gestione articoli per contenuti legali',
      'Strumenti di coinvolgimento clienti',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    links: [
      { href: 'https://avvocatogiuseppeinglese.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/law-firm-website', label: 'GitHub', icon: FaGithub },
    ],
    icon: FaBalanceScale,
  },

  // ─── 11. College Election Site ──────────────────────────────────────────
  {
    name: 'Pietro Gentili',
    title: 'Sito per campagna elettorale universitaria',
    description:
      'Sito di campagna moderno per un candidato alle elezioni universitarie. Realizzato per un deploy rapido e un forte impatto visivo. Online su pietrogentili.it.',
    tags: ['Sviluppo Web'],
    year: '2025',
    whatIDid: [
      'Sito di campagna realizzato per il deploy rapido',
      'Layout mobile-first con forte impatto visivo',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    links: [
      { href: 'https://pietrogentili.it/', label: 'Visita sito', icon: FaGlobe },
    ],
    icon: FaUniversity,
  },

  // ─── 12. Municipal Election Site ───────────────────────────────────────
  {
    name: 'Campagna Comunale — Portoferraio',
    title: 'Sito per campagna elettorale comunale',
    description:
      'Sito di campagna leggero e ad alte performance per un candidato alle elezioni comunali di Portoferraio, Elba. Realizzato con Astro per massima velocità e overhead minimo.',
    tags: ['Sviluppo Web'],
    year: '2024',
    whatIDid: [
      'Sito di campagna comunale con performance massima',
      'Overhead minimo e velocità di caricamento massima con Astro',
    ],
    stack: ['Astro'],
    links: [],
    icon: FaCity,
  },
]

export const metadata: Metadata = {
  title: 'Progetti',
  description: `Progetti web, campagne SEO e sviluppo software di Marco Riformato.`,
}

function TagPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-700 ring-1 ring-inset ring-teal-600/20 dark:bg-teal-400/10 dark:text-teal-400 dark:ring-teal-400/20">
      {label}
    </span>
  )
}

function StackPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-600 ring-1 ring-inset ring-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:ring-zinc-700">
      {label}
    </span>
  )
}

export default function Projects() {
  const featuredProjects = projects.filter((p) => p.featured)
  const regularProjects = projects.filter((p) => !p.featured)

  return (
    <SimpleLayout
      title="Progetti su cui ho lavorato."
      intro="Siti, applicazioni web, campagne SEO e strumenti personalizzati. Alcuni sono pubblici, altri interni — tutti costruiti per risolvere problemi reali."
    >
      {/* FEATURED */}
      {featuredProjects.length > 0 && (
        <div className="mb-16">
          <h2 className="mb-8 text-sm font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Case study in evidenza
          </h2>
          <div className="space-y-8">
            {featuredProjects.map((project) => (
              <FeaturedProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      )}

      {/* REGULAR GRID */}
      <ul
        role="list"
        className="grid grid-cols-1 gap-x-12 gap-y-16 sm:grid-cols-2 lg:grid-cols-3"
      >
        {regularProjects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </ul>
    </SimpleLayout>
  )
}

function FeaturedProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative rounded-2xl border border-zinc-100 p-8 dark:border-zinc-700/40">
      {/* header row */}
      <div className="flex items-start gap-6">
        <div className="relative flex h-14 w-14 flex-none items-center justify-center rounded-full bg-white ring-1 shadow-md shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
          {project.logo ? (
            <Image
              src={project.logo as string}
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 rounded-full object-cover"
              unoptimized
            />
          ) : project.icon ? (
            <project.icon className="h-7 w-7 text-zinc-600 dark:text-zinc-400" />
          ) : null}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="text-xs font-semibold uppercase tracking-widest text-teal-500">
              In evidenza
            </span>
            <span className="text-xs text-zinc-400 dark:text-zinc-500">{project.year}</span>
          </div>
          <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
            {project.name}
          </h2>
          <p className="mt-0.5 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            {project.title}
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            {project.tags.map((tag) => (
              <TagPill key={tag} label={tag} />
            ))}
          </div>
        </div>
      </div>

      {/* description */}
      <div className="mt-6 space-y-3">
        {project.description.split('\n\n').map((para, i) => (
          <p key={i} className="text-sm text-zinc-600 dark:text-zinc-400">
            {para}
          </p>
        ))}
      </div>

      {/* cosa ho fatto */}
      {project.whatIDid && project.whatIDid.length > 0 && (
        <div className="mt-6">
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
            Cosa ho fatto
          </h3>
          <ul className="space-y-1">
            {project.whatIDid.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-zinc-600 dark:text-zinc-400">
                <span className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-teal-500" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* risultato */}
      {project.outcome && (
        <div className="mt-6 rounded-xl border border-teal-100 bg-teal-50 px-4 py-3 dark:border-teal-400/20 dark:bg-teal-400/10">
          <span className="text-xs font-semibold uppercase tracking-widest text-teal-600 dark:text-teal-400">
            Risultato
          </span>
          <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{project.outcome}</p>
        </div>
      )}

      {/* stack */}
      {project.stack && project.stack.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <StackPill key={s} label={s} />
          ))}
        </div>
      )}

      {/* links */}
      {project.links && project.links.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-4">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition hover:text-teal-500 dark:text-zinc-200"
            >
              <link.icon className="h-4 w-4 flex-none" />
              <span>{link.label}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Card as="li">
      {/* icon */}
      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white ring-1 shadow-md shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        {project.logo ? (
          <Image
            src={project.logo as string}
            alt=""
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover"
            unoptimized
          />
        ) : project.icon ? (
          <project.icon className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
        ) : null}
      </div>

      {/* year + tags */}
      <div className="relative z-10 mt-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-zinc-400 dark:text-zinc-500">{project.year}</span>
        {project.tags.map((tag) => (
          <TagPill key={tag} label={tag} />
        ))}
      </div>

      {/* name + subtitle */}
      <h2 className="mt-3 text-base font-semibold text-zinc-800 dark:text-zinc-100">
        {project.name}
      </h2>
      <p className="relative z-10 text-xs font-medium text-teal-600 dark:text-teal-400">
        {project.title}
      </p>

      {/* description (prima parte) */}
      <Card.Description>
        {project.description.split('\n\n')[0]}
      </Card.Description>

      {/* cosa ho fatto */}
      {project.whatIDid && project.whatIDid.length > 0 && (
        <ul className="relative z-10 mt-3 space-y-1">
          {project.whatIDid.slice(0, 4).map((item, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-zinc-500 dark:text-zinc-500">
              <span className="mt-1.5 h-1 w-1 flex-none rounded-full bg-teal-400" />
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* stack */}
      {project.stack && project.stack.length > 0 && (
        <div className="relative z-10 mt-4 flex flex-wrap gap-1">
          {project.stack.map((s) => (
            <StackPill key={s} label={s} />
          ))}
        </div>
      )}

      {/* links */}
      {project.links && project.links.length > 0 && (
        <div className="relative z-10 mt-4 flex flex-wrap gap-4">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center text-sm font-medium text-zinc-400 transition hover:text-teal-500 dark:text-zinc-200"
            >
              <link.icon className="h-4 w-4 flex-none" />
              <span className="ml-1.5">{link.label}</span>
            </a>
          ))}
        </div>
      )}
    </Card>
  )
}
