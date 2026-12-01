import Link from 'next/link'

import { ContainerInner, ContainerOuter } from '@/components/Container'
import { WHATSAPP_DISPLAY, WHATSAPP_URL } from '@/lib/site'

function NavLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="transition hover:text-teal-500 dark:hover:text-teal-400"
    >
      {children}
    </Link>
  )
}

export function Footer() {
  return (
    <footer className="mt-32 flex-none">
      <ContainerOuter>
        <div className="border-t border-zinc-100 pt-10 pb-24 lg:pb-16 dark:border-zinc-700/40">
          <ContainerInner>
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-1 text-sm font-medium text-zinc-800 dark:text-zinc-200">
                <NavLink href="/#servizi">Servizi</NavLink>
                <NavLink href="/#casi-studio">Risultati</NavLink>
                <NavLink href="/contatti">Contatti</NavLink>
                <NavLink href="/articles">Articoli</NavLink>
                <NavLink href="/privacy">Privacy</NavLink>
              </div>
              <div className="flex flex-col items-center gap-1 text-xs text-zinc-400 md:items-end dark:text-zinc-500">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-teal-500">
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
                <p>&copy; {new Date().getFullYear()} Marco Riformato</p>
              </div>
            </div>
          </ContainerInner>
        </div>
      </ContainerOuter>
    </footer>
  )
}
