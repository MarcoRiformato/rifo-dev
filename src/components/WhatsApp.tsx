'use client'

import clsx from 'clsx'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LuPhoneCall } from 'react-icons/lu'

import { WHATSAPP_URL } from '@/lib/site'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
    clarity?: (...args: unknown[]) => void
  }
}

// One call feeds GA4 (gtag), GTM triggers (dataLayer custom event) and Clarity (filterable session event).
export function track(event: string, params?: Record<string, unknown>) {
  window.gtag?.('event', event, params)
  window.dataLayer?.push({ event: `rd_${event}`, ...params })
  if (typeof window.clarity === 'function') window.clarity('event', event)
}

export function WhatsAppIcon(props: React.ComponentPropsWithoutRef<'svg'>) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" {...props}>
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.05-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.48.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43a9.4 9.4 0 0 1 9.43 9.44c0 5.2-4.23 9.43-9.44 9.43m8.03-17.47A11.3 11.3 0 0 0 12.05.7C5.79.7.7 5.79.7 12.04c0 2 .52 3.95 1.52 5.67L.6 23.3l5.72-1.5a11.3 11.3 0 0 0 5.42 1.38h.01c6.25 0 11.34-5.09 11.34-11.34 0-3.03-1.18-5.88-3.32-8.02" />
    </svg>
  )
}

export function WhatsAppButton({
  children = 'Scrivimi su WhatsApp',
  className,
  where,
}: {
  children?: React.ReactNode
  className?: string
  where: string
}) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('whatsapp_click', { where })}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-full bg-[#1f9d55] px-5 py-3 text-base font-semibold text-white shadow-lg shadow-green-900/10 transition hover:bg-[#178a49] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1f9d55]',
        className,
      )}
    >
      <WhatsAppIcon className="h-5 w-5 flex-none" />
      {children}
    </a>
  )
}

// Always-visible button below lg, where the header button is hidden; steps aside next to a form.
export function WhatsAppFloating() {
  // landings (/per-…) keep one call to action: the form
  if (usePathname().startsWith('/per-')) return null
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Scrivimi su WhatsApp"
      onClick={() => track('whatsapp_click', { where: 'floating' })}
      className="nascondi-con-form fixed right-4 bottom-4 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1f9d55] text-white shadow-xl shadow-green-900/20 transition hover:bg-[#178a49] lg:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  )
}

// Sticker that follows you bottom-right on every page, above the mobile WhatsApp button.
// It steps aside while an element marked data-nascondi-adesivo is on screen (it has its own buttons).
// It also watches every form: while one is on screen only the form's button stays visible, so
// <html data-form-in-vista> hides the other sticky buttons too (.nascondi-con-form).
export function AdesivoChiamata() {
  const path = usePathname()
  const [nascosto, setNascosto] = useState(false)

  useEffect(() => {
    setNascosto(false)
    const html = document.documentElement
    const zone = document.querySelectorAll('[data-nascondi-adesivo], form')
    if (!zone.length) return
    const visibili = new Set<Element>()
    const obs = new IntersectionObserver((voci) => {
      voci.forEach((v) =>
        v.isIntersecting ? visibili.add(v.target) : visibili.delete(v.target),
      )
      setNascosto(visibili.size > 0)
      html.toggleAttribute(
        'data-form-in-vista',
        [...visibili].some((z) => z.tagName === 'FORM'),
      )
    })
    zone.forEach((z) => obs.observe(z))
    return () => {
      obs.disconnect()
      html.removeAttribute('data-form-in-vista')
    }
  }, [path])

  if (path === '/contatti' || path === '/grazie') return null
  return (
    <Link
      // landings (/per-…) have the form on the page: never send the visitor away
      href={path.startsWith('/per-') ? '#modulo' : '/contatti'}
      aria-hidden={nascosto || undefined}
      tabIndex={nascosto ? -1 : undefined}
      data-track="adesivo_click"
      className={clsx(
        'fixed right-4 bottom-[5.25rem] z-40 inline-flex -rotate-2 items-center gap-2 rounded-full border-2 border-black/20 bg-lime-300 px-4 py-2.5 text-sm font-semibold text-black shadow-xl shadow-black/50 transition duration-300 hover:rotate-0 hover:bg-lime-200 lg:bottom-6 lg:px-5 lg:py-3 lg:text-base',
        nascosto && 'pointer-events-none translate-y-6 opacity-0',
      )}
    >
      <LuPhoneCall aria-hidden="true" className="h-4 w-4 flex-none" />
      Prenota una chiamata
    </Link>
  )
}
