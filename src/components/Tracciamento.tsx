'use client'

// Micro-conversions for the whole site, without tagging every element by hand:
// every click on a link/button/summary, scroll depth, sections seen, time on page, form start.
// Elements can name their own event with data-track="nome"; WhatsApp links are skipped
// because WhatsAppButton already sends whatsapp_click.
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

import { track } from '@/components/WhatsApp'

const testo = (el: Element) =>
  (el.getAttribute('aria-label') || el.textContent || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80)

const sezione = (el: Element) => el.closest('[id]')?.id || 'pagina'

export function Tracciamento() {
  const path = usePathname()

  // clicks: one delegated listener for the whole document
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const el = (e.target as Element | null)?.closest(
        'a, button, summary, [data-track]',
      )
      if (!el) return
      const base = { testo: testo(el), sezione: sezione(el), path }
      const nome = el.getAttribute('data-track')
      if (nome) return track(nome, base)
      if (el.tagName === 'SUMMARY') {
        // fires before the toggle: an open details is being closed
        if (!el.parentElement?.hasAttribute('open'))
          track('apri_dettaglio', base)
        return
      }
      if (el.tagName === 'A') {
        const href = (el as HTMLAnchorElement).href
        if (href.includes('wa.me') || href.includes('whatsapp')) return
        if (href.startsWith('tel:')) return track('click_telefono', base)
        if (href.startsWith('mailto:')) return track('click_email', base)
        const url = new URL(href, location.href)
        if (url.host !== location.host)
          return track('click_esterno', { ...base, dest: url.href })
        if (url.pathname === location.pathname && url.hash)
          return track('click_ancora', { ...base, dest: url.hash })
        return track('click_interno', { ...base, dest: url.pathname })
      }
      track('click_pulsante', base)
    }
    function onCopy() {
      track('copia_testo', {
        testo: String(window.getSelection()).slice(0, 80),
        path,
      })
    }
    document.addEventListener('click', onClick, { capture: true })
    document.addEventListener('copy', onCopy)
    return () => {
      document.removeEventListener('click', onClick, { capture: true })
      document.removeEventListener('copy', onCopy)
    }
  }, [path])

  // per page: scroll depth, sections seen, time spent, form started
  useEffect(() => {
    const soglie = [25, 50, 75, 90]
    const fatte = new Set<number>()
    function onScroll() {
      const h = document.documentElement
      const pct = ((h.scrollTop + innerHeight) / h.scrollHeight) * 100
      for (const s of soglie)
        if (pct >= s && !fatte.has(s)) {
          fatte.add(s)
          track('scroll_profondita', { percentuale: s, path })
        }
    }
    addEventListener('scroll', onScroll, { passive: true })

    const viste = new Set<string>()
    const obs = new IntersectionObserver(
      (voci) =>
        voci.forEach((v) => {
          const id = (v.target as HTMLElement).id
          if (v.isIntersecting && !viste.has(id)) {
            viste.add(id)
            track('vista_sezione', { sezione: id, path })
          }
        }),
      { threshold: 0.3 },
    )
    // elements with an id are the page sections (casi-studio, faq, modulo…); form fields excluded
    document
      .querySelectorAll('main [id]:not(input, select, textarea)')
      .forEach((el) => obs.observe(el))

    const timer = [30, 60, 120].map((s) =>
      setTimeout(() => track('tempo_pagina', { secondi: s, path }), s * 1000),
    )

    let iniziato = false
    function onFocus(e: FocusEvent) {
      const form = (e.target as Element | null)?.closest('form')
      if (!form || iniziato) return
      iniziato = true
      track('modulo_inizio', {
        campo: (e.target as HTMLInputElement).name,
        path,
      })
    }
    document.addEventListener('focusin', onFocus)

    return () => {
      removeEventListener('scroll', onScroll)
      obs.disconnect()
      timer.forEach(clearTimeout)
      document.removeEventListener('focusin', onFocus)
    }
  }, [path])

  return null
}
