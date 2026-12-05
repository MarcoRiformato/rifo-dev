'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Popover,
  PopoverButton,
  PopoverBackdrop,
  PopoverPanel,
} from '@headlessui/react'

import { WhatsAppButton } from '@/components/WhatsApp'
import avatarImage from '@/images/marco.jpg'

const links = [
  ['/#servizi', 'Servizi'],
  ['/#casi-studio', 'Risultati'],
  ['/strumento-ai', 'Strumento AI'],
  ['/#prezzo', 'Prezzo'],
  ['/#chi-sono', 'Chi sono'],
  ['/contatti', 'Contatti'],
] as const

function MobileNavigation() {
  return (
    <Popover className="md:hidden">
      <PopoverButton className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-zinc-200">
        Menu
      </PopoverButton>
      <PopoverBackdrop
        transition
        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs duration-150 data-closed:opacity-0"
      />
      <PopoverPanel
        focus
        transition
        className="fixed inset-x-4 top-4 z-50 origin-top rounded-2xl border border-white/10 bg-zinc-900 p-6 duration-150 data-closed:scale-95 data-closed:opacity-0"
      >
        <div className="flex justify-end">
          <PopoverButton
            aria-label="Chiudi menu"
            className="-m-1 p-1 text-2xl leading-none text-zinc-400"
          >
            ×
          </PopoverButton>
        </div>
        <nav>
          <ul className="divide-y divide-white/5 text-lg text-zinc-200">
            {links.map(([href, label]) => (
              <li key={href}>
                <PopoverButton as={Link} href={href} className="block py-3">
                  {label}
                </PopoverButton>
              </li>
            ))}
          </ul>
        </nav>
      </PopoverPanel>
    </Popover>
  )
}

export function Header() {
  // Landings (/per-...) show no site menu: links away lose ad traffic.
  const isLanding = usePathname().startsWith('/per-')

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-[#07080a]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 sm:px-8">
        {/* on landings the logo is not a link either: no way out but the form */}
        <Link
          href={isLanding ? '#hero' : '/'}
          className="flex items-center gap-3"
        >
          <Image
            src={avatarImage}
            alt=""
            sizes="2.25rem"
            className="h-9 w-9 rounded-full object-cover object-top"
            priority
          />
          <span className="text-base font-semibold tracking-tight text-white">
            Marco Riformato
          </span>
        </Link>
        <div className="flex flex-1 justify-end md:justify-center">
          {!isLanding && (
            <>
              <MobileNavigation />
              <nav className="hidden md:block">
                <ul className="flex text-sm font-medium text-zinc-400">
                  {links.map(([href, label]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="block px-3 py-2 whitespace-nowrap transition hover:text-white"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </>
          )}
        </div>
        {!isLanding && (
          <div className="nascondi-con-form hidden lg:block">
            <WhatsAppButton where="header" className="px-4 py-2 text-sm">
              WhatsApp
            </WhatsAppButton>
          </div>
        )}
      </div>
    </header>
  )
}
