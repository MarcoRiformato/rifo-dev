import Link from 'next/link'

import { Container } from '@/components/Container'

export default function NotFound() {
  return (
    <Container className="pt-20 sm:pt-32">
      <div className="flex flex-col items-center text-center">
        <p className="font-mono text-7xl font-semibold text-lime-300">404</p>
        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Pagina non trovata
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Questa pagina non esiste più o non è mai esistita.
        </p>
        <Link
          href="/"
          className="mt-8 rounded-full border border-white/15 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/5"
        >
          Torna alla home
        </Link>
      </div>
    </Container>
  )
}
