'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/site'

const links = [
  ['/#servizi', 'Servizi'],
  ['/#casi-studio', 'Risultati'],
  ['/strumento-ai', 'Strumento AI'],
  ['/contatti', 'Contatti'],
  ['/articles', 'Articoli'],
  ['/privacy', 'Privacy'],
] as const

export function Footer() {
  // Landings (/per-...) keep only the legal bits: no links away from the form.
  if (usePathname().startsWith('/per-'))
    return (
      <footer className="mt-32 border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 pt-10 pb-24 text-xs text-zinc-500 sm:px-8 lg:pb-12">
          <a
            href="/privacy"
            target="_blank"
            rel="noopener"
            className="hover:text-white"
          >
            Informativa privacy
          </a>
          <p>
            &copy; {new Date().getFullYear()} Marco Riformato · P.IVA 07335600487
          </p>
        </div>
      </footer>
    )
  return (
    <footer className="mt-32 border-t border-white/5">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 pt-10 pb-24 sm:px-8 md:flex-row lg:pb-12">
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm text-zinc-400">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className="transition hover:text-white"
            >
              {label}
            </Link>
          ))}
        </div>
        <div className="flex flex-col items-center gap-1 text-xs text-zinc-500 md:items-end">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono hover:text-white"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
          <a href="mailto:marco.riformato@gmail.com" className="hover:text-white">
            marco.riformato@gmail.com
          </a>
          <p>
            &copy; {new Date().getFullYear()} Marco Riformato · P.IVA 07335600487
          </p>
        </div>
      </div>
    </footer>
  )
}
