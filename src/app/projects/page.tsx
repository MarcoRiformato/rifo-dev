'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Image from 'next/image'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from 'framer-motion'

import { SimpleLayout } from '@/components/SimpleLayout'
import logoForum from '@/images/logos/forum_logo.webp'
import logoFlexicare from '@/images/logos/flexicare.webp'
import logoPhoops from '@/images/logos/phoops_srl_logo.webp'
import logoTecnoconference from '@/images/logos/tecnoconference_logo.webp'
import {
  FaGlobe,
  FaGithub,
  FaSeedling,
  FaHome,
  FaCalendarAlt,
  FaShoppingCart,
  FaSearch,
  FaBalanceScale,
  FaUniversity,
  FaCity,
} from 'react-icons/fa'

// ─────────────────────────────────────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────────────────────────────────────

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
  noScreenshot?: boolean
  screenshotUrl?: string
  links: ProjectLink[]
  logo?: string | { src: string }
  icon?: React.ComponentType<{ className?: string }>
}

// ─────────────────────────────────────────────────────────────────────────────
// Data
// ─────────────────────────────────────────────────────────────────────────────

const projects: Project[] = [
  {
    name: 'JDEvents',
    title: 'Dal Salvataggio del Dominio al Redesign Completo',
    description:
      "JDEvents è una società di produzione eventi con sede a Firenze — allestimenti, audio, luci e scenografia per matrimoni di lusso ed eventi corporate in Toscana.\n\nIl progetto è iniziato come emergenza: il sito era stato colpito da un attacco grave che rischiava di compromettere l'intero dominio e la presenza online del cliente. Sono intervenuto immediatamente — ho contenuto l'attacco, messo in sicurezza il dominio tramite redirect strategici e mantenuto la brand presence attiva con una pagina placeholder pulita, evitando che Google penalizzasse o deindicizzasse il sito durante la crisi.\n\nUna volta stabilizzata la situazione, il cliente ha deciso di affidarmi l'intero redesign. Sto attualmente costruendo la nuova versione del sito da zero: architettura frontend avanzata con animazioni complesse, dynamic masking, effetti visivi custom e transizioni fluide realizzate con GSAP e Framer Motion.\n\nJDEvents è il mio cliente più importante fuori dalla rete di conoscenze personali — un rapporto professionale costruito sulla fiducia guadagnata sul campo, partito da una situazione di crisi e trasformato in una collaborazione continuativa.",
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
    noScreenshot: true,
    links: [{ href: 'https://jdeventsrl.com/', label: 'Visita sito', icon: FaGlobe }],
    icon: FaCalendarAlt,
  },
  {
    name: 'Fattoria Bonaparte',
    title: 'Realizzazione sito + SEO Programmatica',
    description:
      "Fattoria Bonaparte è un'azienda agrituristica e vinicola sull'Isola d'Elba. Non aveva presenza online né visibilità organica. Ho costruito il sito da zero e progettato un'architettura SEO completa attorno ad esso.\n\nIl cuore del progetto è stata una campagna di SEO programmatica: ho generato e strutturato oltre 300 pagine mirate che coprono varietà di vini, prodotti agricoli e landing page geolocalizzate, tutte collegate in un'architettura interna coerente e completamente scansionabile.\n\nHo gestito anche una strategia completa di Local SEO e ottimizzazione di Google My Business, puntando a ricerche specifiche per il turismo elbano.",
    tags: ['SEO', 'Sviluppo Web'],
    year: '2025',
    whatIDid: [
      'Realizzazione completa del sito da zero',
      'SEO Programmatica: 300+ pagine mirate generate e strutturate',
      'Architettura di link interni coerente e scansionabile',
      'Local SEO + ottimizzazione Google My Business',
      'Monitoraggio continuo con rank tracker su misura',
    ],
    outcome: 'Crescita organica misurabile entro poche settimane dal lancio.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/fattoria-bonaparte.png',
    links: [
      { href: 'https://www.elba-fattoriabonaparte.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/FattoriaBonaparte', label: 'GitHub', icon: FaGithub },
    ],
    icon: FaSeedling,
  },
  {
    name: 'Ristrutturazioni Saronno',
    title: 'Realizzazione sito + pSEO + Local SEO',
    description:
      "Un'impresa di ristrutturazioni edilizie dell'area di Saronno aveva bisogno di un sito con forte visibilità locale. Ho realizzato il sito con architettura di SEO programmatica e Local SEO per intercettare le ricerche per servizio + zona geografica.\n\nHo curato l'architettura dei link interni per garantire piena scansionabilità, e sviluppato un Rank Tracker personalizzato per monitorare autonomamente i movimenti SERP del cliente.",
    tags: ['SEO', 'Sviluppo Web'],
    year: '2026',
    whatIDid: [
      'Sito con architettura pSEO e Local SEO',
      'Link interni curati per piena scansionabilità',
      'Rank Tracker personalizzato per monitoraggio SERP',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/ristrutturazioni-saronno.png',
    links: [{ href: 'https://www.ristrutturazioniSaronno.it/', label: 'Visita sito', icon: FaGlobe }],
    icon: FaHome,
  },
  {
    name: 'Forum Giovani Elba',
    title: 'CMS personalizzato, sistema di voto, bacheca lavoro',
    description:
      "Un'organizzazione giovanile sull'Isola d'Elba aveva bisogno di una piattaforma digitale completa — non un template, un sistema vero. Ho costruito un CMS personalizzato da zero con CRUD per articoli e documenti, modulo elezioni sicuro e interfaccia admin per utenti non tecnici.\n\nIl sistema ha gestito oltre 400 votanti reali. La piattaforma è stata poi estesa con una bacheca lavoro e un sistema di matching tra candidati e datori di lavoro locali.",
    tags: ['Sviluppo Web', 'CMS Personalizzato'],
    year: '2023 – in corso',
    whatIDid: [
      'CMS da zero (nessuna soluzione preconfezionata)',
      'CRUD completo per articoli, documenti e media',
      'Sistema elezioni sicuro e scalabile (400+ votanti)',
      'Bacheca lavoro con matching candidati',
      'Admin multi-ruolo per utenti non tecnici',
    ],
    stack: ['Laravel', 'Vue 3', 'MySQL', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/forum-giovani-elba.png',
    links: [
      { href: 'https://forumgiovanielba.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/ForumGiovanile', label: 'GitHub', icon: FaGithub },
    ],
    logo: logoForum,
  },
  {
    name: 'Phoops',
    title: 'App web e mobile per il settore pubblico italiano',
    description:
      "Due anni come analista programmatore presso Phoops — software company che lavora con comuni e istituzioni regionali italiane. Ho progettato e sviluppato app web per gestione sosta e cittadinanza attiva (Firenze e Arezzo), app mobile cross-platform per 5 città in Italia e Germania, e integrato un sistema di reportistica per la sanità di Regione Toscana.",
    tags: ['Sviluppo Web', 'Mobile', 'Enterprise'],
    year: '2023 – 2025',
    whatIDid: [
      'App web per gestione sosta e cittadinanza attiva (Firenze, Arezzo)',
      'App mobile cross-platform per 5 città in Italia + Germania',
      'Architettura a microservizi backend',
      'Reportistica per la sanità di Regione Toscana',
      'Supporto tecnico infrastruttura sanitaria regionale',
    ],
    stack: ['Vue 3', 'NativeScript', 'Java Spring', 'Python', 'Flask', 'Docker', 'Elasticsearch', 'MySQL'],
    links: [],
    logo: logoPhoops,
  },
  {
    name: 'JDOutlet',
    title: 'Piattaforma e-commerce personalizzata',
    description:
      "Un outlet di materiali usati e ricondizionati aveva bisogno di una piattaforma e-commerce su misura — le soluzioni standard non si adattavano alla natura irregolare dello stock. Ho realizzato un'esperienza d'acquisto snella con listing prodotti ottimizzato per inventario non ripetibile.",
    tags: ['Sviluppo Web', 'E-commerce'],
    year: '2025',
    whatIDid: [
      'E-commerce per inventario irregolare e non ripetibile',
      'UX di navigazione e listing prodotti ottimizzata',
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/jdoutlet.png',
    links: [{ href: 'https://jdshop-nze6xbnl.on-forge.com/shop', label: 'Visita sito', icon: FaGlobe }],
    icon: FaShoppingCart,
  },
  {
    name: 'Rank Tracker',
    title: 'Strumento di monitoraggio Local SEO',
    description:
      "Applicazione standalone per monitorare autonomamente i movimenti SEO locali e le variazioni SERP nelle campagne dei clienti. Traccia le variazioni di posizione nel tempo per keyword mirate in aree geografiche specifiche. Nato per uso interno, è ora utilizzato nelle campagne SEO di più clienti.",
    tags: ['Tooling', 'SEO'],
    year: '2026',
    whatIDid: [
      'Monitoraggio autonomo rank in campagne Local SEO',
      'Tracciamento variazioni posizione nel tempo',
      'Monitoraggio SERP geografico per cliente',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
    links: [],
    icon: FaSearch,
  },
  {
    name: 'Tecnoconference',
    title: 'Gestione magazzino multi-sede',
    description:
      "Strumento interno per gestire e visualizzare l'inventario di attrezzature per conferenze su tre sedi: Milano, Firenze e Roma. Sincronizzazione real-time dei dati di stock tra reparti (amministrazione, commerciale, magazzino, IT) da un'unica interfaccia.",
    tags: ['Sviluppo Web', 'Enterprise'],
    year: '2022 – 2023',
    whatIDid: [
      'Vista unificata inventario su tre sedi',
      'Integrazione dati multi-sorgente e sync real-time',
      'Accesso cross-dipartimentale da un\'unica interfaccia',
    ],
    stack: ['PHP', 'Laravel', 'Vue 3', 'MySQL'],
    links: [],
    logo: logoTecnoconference,
  },
  {
    name: 'Flexicare Italia',
    title: 'Landing page ad alta conversione',
    description:
      "Landing page ottimizzata per le performance per una startup emergente nel mercato italiano. Realizzata con vincoli di progetto stringenti, con focus prioritario su tasso di conversione e velocità di caricamento.",
    tags: ['Sviluppo Web', 'Landing Page'],
    year: '2025',
    whatIDid: [
      'Landing page performance-first',
      'Focus su conversione e velocità sotto vincoli stretti',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/flexicare.png',
    links: [
      { href: 'https://www.flexicareitalia.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/SaluteFlessibile', label: 'GitHub', icon: FaGithub },
    ],
    logo: logoFlexicare,
  },
  {
    name: 'Avvocato Giuseppe Inglese',
    title: 'Sito per studio legale',
    description:
      "Presenza web completa per uno studio legale genovese. Ho realizzato un sistema di gestione articoli per la pubblicazione di contenuti legali e strumenti di coinvolgimento clienti. Online su avvocatogiuseppeinglese.it.",
    tags: ['Sviluppo Web'],
    year: '2024',
    whatIDid: [
      'Realizzazione completa del sito',
      'Gestione articoli per contenuti legali',
      'Strumenti di coinvolgimento clienti',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/avvocato.png',
    links: [
      { href: 'https://avvocatogiuseppeinglese.it/', label: 'Visita sito', icon: FaGlobe },
      { href: 'https://github.com/MarcoRiformato/law-firm-website', label: 'GitHub', icon: FaGithub },
    ],
    icon: FaBalanceScale,
  },
  {
    name: 'Pietro Gentili',
    title: 'Sito per campagna elettorale universitaria',
    description:
      "Sito di campagna moderno per un candidato alle elezioni universitarie. Realizzato per un deploy rapido con forte impatto visivo. Online su pietrogentili.it.",
    tags: ['Sviluppo Web'],
    year: '2025',
    whatIDid: [
      'Deploy rapido con forte impatto visivo',
      'Layout mobile-first',
    ],
    stack: ['Next.js', 'Tailwind CSS'],
    screenshotUrl: '/screenshots/pietro-gentili.png',
    links: [{ href: 'https://pietrogentili.it/', label: 'Visita sito', icon: FaGlobe }],
    icon: FaUniversity,
  },
  {
    name: 'Campagna Comunale — Portoferraio',
    title: 'Sito per campagna elettorale comunale',
    description:
      "Sito di campagna leggero e ad alte performance per un candidato alle elezioni comunali di Portoferraio, Elba. Realizzato con Astro per massima velocità e overhead minimo.",
    tags: ['Sviluppo Web'],
    year: '2024',
    whatIDid: [
      'Performance massima con Astro',
      'Overhead minimo, caricamento istantaneo',
    ],
    stack: ['Astro'],
    screenshotUrl: '/screenshots/campagna-comunale.png',
    links: [{ href: 'https://old.pietrogentili.it/', label: 'Visita sito', icon: FaGlobe }],
    icon: FaCity,
  },
]

const allTags = ['Tutti', ...Array.from(new Set(projects.flatMap((p) => p.tags)))]

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

// Static screenshots are stored in /public/screenshots/ — no external API needed.
function screenshotSrc(project: Project): string | null {
  if (project.noScreenshot) return null
  return project.screenshotUrl ?? null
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

// ─────────────────────────────────────────────────────────────────────────────
// Cursor spotlight — desktop only
// ─────────────────────────────────────────────────────────────────────────────

function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -9999, y: -9999 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const onMove = (e: MouseEvent) => { setPos({ x: e.clientX, y: e.clientY }); setActive(true) }
    const onLeave = () => setActive(false)
    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    return () => { window.removeEventListener('mousemove', onMove); document.removeEventListener('mouseleave', onLeave) }
  }, [])

  if (!active) return null
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20"
      style={{ background: `radial-gradient(500px circle at ${pos.x}px ${pos.y}px, rgba(20,184,166,0.07), transparent 60%)` }}
    />
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Magnetic button — desktop only
// ─────────────────────────────────────────────────────────────────────────────

function MagneticLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 20 })
  const sy = useSpring(y, { stiffness: 300, damping: 20 })

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }, [x, y])

  const onLeave = useCallback(() => { x.set(0); y.set(0) }, [x, y])

  return (
    <motion.a ref={ref} href={href} target="_blank" rel="noopener noreferrer"
      className={className} style={{ x: sx, y: sy }}
      onMouseMove={onMove} onMouseLeave={onLeave}
    >
      {children}
    </motion.a>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// 3D Tilt — desktop only, no transformStyle (avoids mobile stacking issues)
// ─────────────────────────────────────────────────────────────────────────────

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [isHover, setIsHover] = useState(false)
  const rotX = useMotionValue(0)
  const rotY = useMotionValue(0)
  const sRotX = useSpring(rotX, { stiffness: 200, damping: 25 })
  const sRotY = useSpring(rotY, { stiffness: 200, damping: 25 })
  const [canHover, setCanHover] = useState(false)

  useEffect(() => {
    setCanHover(window.matchMedia('(hover: hover) and (pointer: fine)').matches)
  }, [])

  const onMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current || !canHover) return
    const r = ref.current.getBoundingClientRect()
    rotX.set(-((e.clientY - r.top) / r.height - 0.5) * 10)
    rotY.set(((e.clientX - r.left) / r.width - 0.5) * 10)
  }, [rotX, rotY, canHover])

  const onLeave = useCallback(() => { rotX.set(0); rotY.set(0) }, [rotX, rotY])

  if (!canHover) return <div className={className}>{children}</div>

  return (
    <motion.div ref={ref} className={className}
      style={{ rotateX: sRotX, rotateY: sRotY, perspective: 800 }}
      onMouseMove={onMove} onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Featured card
// ─────────────────────────────────────────────────────────────────────────────

function FeaturedCard({ project }: { project: Project }) {
  const src = screenshotSrc(project)

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-2xl border border-white/50 bg-white/60 shadow-xl shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/40 dark:shadow-zinc-900/30"
    >
      {/* Animated gradient background */}
      <div className="pointer-events-none absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(ellipse at 0% 0%, rgba(20,184,166,0.14) 0%, transparent 55%), radial-gradient(ellipse at 100% 100%, rgba(99,102,241,0.10) 0%, transparent 55%)', animation: 'gradShift 10s ease-in-out infinite alternate' }} />

      <style>{`
        @keyframes gradShift { 0% { opacity:.8 } 100% { opacity:1 } }
        @keyframes pulseDot { 0%,100% { opacity:1; transform:scale(1) } 50% { opacity:.4; transform:scale(1.6) } }
      `}</style>

      {/* Screenshot banner */}
      {src && (
        <div className="h-40 w-full overflow-hidden sm:h-52">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={`Anteprima ${project.name}`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      )}

      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-white ring-1 shadow-md shadow-zinc-800/5 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
            {project.logo
              ? <Image src={project.logo as string} alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" unoptimized />
              : project.icon
                ? <project.icon className="h-5 w-5 text-zinc-600 dark:text-zinc-400" />
                : null}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-2.5 py-0.5 text-xs font-semibold text-teal-600 ring-1 ring-teal-500/20 dark:text-teal-400">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-500" style={{ animation: 'pulseDot 1.8s ease-in-out infinite' }} />
                In sviluppo
              </span>
              <span className="text-xs text-zinc-400 dark:text-zinc-500">{project.year}</span>
            </div>
            <h2 className="text-lg font-bold leading-tight text-zinc-800 sm:text-xl dark:text-zinc-100">{project.name}</h2>
            <p className="mt-0.5 text-sm font-medium text-teal-600 dark:text-teal-400">{project.title}</p>
          </div>
        </div>

        {/* Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => <TagPill key={tag} label={tag} />)}
        </div>

        {/* Description — first para always visible, rest hidden on mobile */}
        <div className="mt-5 space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
          {project.description.split('\n\n').map((para, i) => (
            <p key={i} className={i > 0 ? 'hidden sm:block' : ''}>{para}</p>
          ))}
        </div>

        {/* Cosa ho fatto */}
        {project.whatIDid.length > 0 && (
          <div className="mt-6 rounded-xl border border-white/60 bg-white/50 px-4 py-4 backdrop-blur-sm dark:border-white/10 dark:bg-white/5">
            <p className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              Cosa ho fatto
            </p>
            <ul className="space-y-2">
              {project.whatIDid.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                  <span className="mt-[7px] h-1.5 w-1.5 flex-none rounded-full bg-teal-500" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Outcome */}
        {project.outcome && (
          <div className="mt-4 flex items-start gap-2 rounded-xl border border-teal-100 bg-teal-50/70 px-4 py-3 dark:border-teal-400/20 dark:bg-teal-400/10">
            <span className="mt-0.5 text-teal-500">→</span>
            <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{project.outcome}</p>
          </div>
        )}

        {/* Stack */}
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((s) => <StackPill key={s} label={s} />)}
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <MagneticLink key={link.href} href={link.href}
                className="inline-flex items-center gap-2 rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-600 dark:bg-zinc-700 dark:hover:bg-teal-600"
              >
                <link.icon className="h-4 w-4 flex-none" />
                {link.label}
              </MagneticLink>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Regular project card
// ─────────────────────────────────────────────────────────────────────────────

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const src = screenshotSrc(project)

  return (
    <TiltCard>
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.4, delay: Math.min(index * 0.06, 0.4), ease: [0.16, 1, 0.3, 1] }}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/50 bg-white/60 shadow-lg shadow-zinc-900/5 backdrop-blur-xl dark:border-white/10 dark:bg-zinc-900/40"
      >
        {/* Screenshot */}
        {src ? (
          <div className="h-32 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={`Anteprima ${project.name}`}
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-105"
              loading="lazy"
            />
          </div>
        ) : (
          /* No URL — tinted placeholder with icon */
          <div className="flex h-24 w-full items-center justify-center bg-zinc-50 dark:bg-zinc-800/60">
            {project.logo
              ? <Image src={project.logo as string} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover opacity-40" unoptimized />
              : project.icon
                ? <project.icon className="h-8 w-8 text-zinc-300 dark:text-zinc-600" />
                : null}
          </div>
        )}

        {/* Card body */}
        <div className="flex flex-1 flex-col p-5">
          {/* Year + tags */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-zinc-400 dark:text-zinc-500">{project.year}</span>
            {project.tags.map((tag) => <TagPill key={tag} label={tag} />)}
          </div>

          {/* Name + icon */}
          <div className="mt-3 flex items-start gap-3">
            {!src && (
              <div className="flex h-8 w-8 flex-none items-center justify-center rounded-full bg-zinc-100 dark:bg-zinc-700">
                {project.logo
                  ? <Image src={project.logo as string} alt="" width={24} height={24} className="h-6 w-6 rounded-full object-cover" unoptimized />
                  : project.icon
                    ? <project.icon className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                    : null}
              </div>
            )}
            <div className="min-w-0">
              <h3 className="text-base font-semibold leading-tight text-zinc-800 dark:text-zinc-100">{project.name}</h3>
              <p className="mt-0.5 text-xs font-medium text-teal-600 dark:text-teal-400">{project.title}</p>
            </div>
          </div>

          {/* Description */}
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
            {project.description.split('\n\n')[0]}
          </p>

          {/* Cosa ho fatto */}
          {project.whatIDid.length > 0 && (
            <ul className="mt-3 space-y-1.5 rounded-lg bg-zinc-50 px-3 py-2.5 dark:bg-zinc-800/50">
              {project.whatIDid.slice(0, 3).map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
                  <span className="mt-[5px] h-1 w-1 flex-none rounded-full bg-teal-400" />
                  {item}
                </li>
              ))}
            </ul>
          )}

          {/* Spacer pushes stack + links to bottom */}
          <div className="flex-1" />

          {/* Stack */}
          <div className="mt-4 flex flex-wrap gap-1">
            {project.stack.map((s) => <StackPill key={s} label={s} />)}
          </div>

          {/* Links */}
          {project.links.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-3 border-t border-zinc-100 pt-3 dark:border-zinc-700/40">
              {project.links.map((link) => (
                <MagneticLink key={link.href} href={link.href}
                  className="flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition hover:text-teal-500 dark:text-zinc-300 dark:hover:text-teal-400"
                >
                  <link.icon className="h-4 w-4 flex-none" />
                  <span>{link.label}</span>
                </MagneticLink>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </TiltCard>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Page
// ─────────────────────────────────────────────────────────────────────────────

export default function Projects() {
  const [activeTag, setActiveTag] = useState('Tutti')

  const featuredProjects = projects.filter((p) => p.featured)
  const regularProjects = projects.filter((p) => !p.featured)
  const filtered = activeTag === 'Tutti' ? regularProjects : regularProjects.filter((p) => p.tags.includes(activeTag))

  return (
    <>
      <CursorSpotlight />

      {/* Ambient blobs — give glassmorphism cards colour to blur through */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-teal-400/20 blur-3xl dark:bg-teal-500/15" />
        <div className="absolute top-1/3 -right-48 h-[400px] w-[400px] rounded-full bg-indigo-400/15 blur-3xl dark:bg-indigo-500/10" />
        <div className="absolute bottom-1/4 left-1/3 h-[320px] w-[320px] rounded-full bg-purple-400/10 blur-3xl dark:bg-purple-500/10" />
        <div className="absolute bottom-0 right-1/4 h-[280px] w-[280px] rounded-full bg-teal-300/10 blur-3xl dark:bg-teal-400/8" />
      </div>

      <SimpleLayout
        title="Progetti su cui ho lavorato."
        intro="Siti, applicazioni web, campagne SEO e strumenti personalizzati. Alcuni pubblici, altri interni — tutti costruiti per risolvere problemi reali."
      >
        {/* Featured */}
        {featuredProjects.length > 0 && (
          <motion.section className="mb-14" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              Case study in evidenza
            </p>
            {featuredProjects.map((p) => <FeaturedCard key={p.name} project={p} />)}
          </motion.section>
        )}

        {/* Tag filter bar */}
        <div className="mb-8 hidden gap-2 overflow-x-auto pb-1 sm:flex sm:flex-wrap sm:overflow-visible sm:pb-0">
          {allTags.map((tag) => (
            <button key={tag} onClick={() => setActiveTag(tag)}
              className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium transition-all ${activeTag === tag
                ? 'bg-teal-500 text-white shadow-sm'
                : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700'
                }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.ul
          role="list"
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.li
                key={project.name}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  initial={{ x: i % 2 === 0 ? -70 : 70, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  <ProjectCard project={project} index={i} />
                </motion.div>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        {filtered.length === 0 && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8 text-sm text-zinc-400 dark:text-zinc-500">
            Nessun progetto in questa categoria.
          </motion.p>
        )}
      </SimpleLayout>
    </>
  )
}
