'use client'

import { useState } from 'react'
import Link from 'next/link'
import { LuCheck } from 'react-icons/lu'
import { useRouter } from 'next/navigation'

import { track, WhatsAppButton } from '@/components/WhatsApp'

const field =
  'mt-1 block w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base text-zinc-900 shadow-xs focus:border-lime-300 focus:ring-2 focus:ring-lime-300/20 focus:outline-none dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100'
const label = 'block text-sm font-medium text-zinc-800 dark:text-zinc-200'

export function ContactForm({
  source = 'home',
  attivita,
  submitLabel = 'Richiamami',
}: {
  source?: string
  attivita?: string // set on sector landings: skips the business-type question
  submitLabel?: string
}) {
  const router = useRouter()
  const [status, setStatus] = useState<'idle' | 'sending' | 'error'>('idle')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    const data = Object.fromEntries(new FormData(e.currentTarget))
    try {
      const res = await fetch('/api/contatti', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, source, page: window.location.href }),
      })
      if (!res.ok) throw new Error()
      track('generate_lead', { source })
      router.push('/grazie')
    } catch {
      track('form_errore', { source })
      setStatus('error')
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-3.5">
      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className={label}>
            Nome e cognome
          </label>
          <input
            id="nome"
            name="nome"
            required
            autoComplete="name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="telefono" className={label}>
            Telefono
          </label>
          <input
            id="telefono"
            name="telefono"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            className={field}
          />
        </div>
      </div>
      {attivita ? (
        <input type="hidden" name="attivita" value={attivita} />
      ) : (
        <div>
          <label htmlFor="attivita" className={label}>
            Di cosa si occupa la tua impresa?
          </label>
          <select
            id="attivita"
            name="attivita"
            required
            defaultValue=""
            className={field}
          >
            <option value="" disabled>
              Scegli
            </option>
            <option>Serramenti e infissi</option>
            <option>Ristrutturazioni</option>
            <option>Edilizia</option>
            <option>Cucine</option>
            <option>Bagni</option>
            <option>Altro</option>
          </select>
        </div>
      )}
      {/* qualifying question from the sales plan: under 300 € a month is not the right client */}
      <div>
        <label htmlFor="spesa" className={label}>
          Quanto spendete oggi al mese per trovare clienti?
        </label>
        <select
          id="spesa"
          name="spesa"
          required
          defaultValue=""
          className={field}
        >
          <option value="" disabled>
            Scegli
          </option>
          <option>Niente, lavoriamo col passaparola</option>
          <option>Meno di 300 €</option>
          <option>Da 300 a 1.000 €</option>
          <option>Più di 1.000 €</option>
        </select>
      </div>
      <div>
        <label htmlFor="messaggio" className={label}>
          Zona e cosa vorresti ottenere{' '}
          <span className="font-normal text-zinc-500">(facoltativo)</span>
        </label>
        <textarea id="messaggio" name="messaggio" rows={2} className={field} />
      </div>
      {/* honeypot: hidden from people, bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="sito_web">Non compilare</label>
        <input id="sito_web" name="sito_web" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400">
        <input
          type="checkbox"
          name="privacy"
          required
          className="mt-1 h-4 w-4 flex-none accent-lime-300"
        />
        <span>
          Ho letto l&apos;
          <Link
            href="/privacy"
            target="_blank"
            className="underline hover:text-lime-300"
          >
            informativa privacy
          </Link>{' '}
          e accetto di essere ricontattato.
        </span>
      </label>
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-full bg-lime-300 px-5 py-3 text-base font-semibold text-black transition hover:bg-lime-200 disabled:opacity-60"
      >
        {status === 'sending' ? 'Invio in corso…' : submitLabel}
      </button>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-zinc-400">
        {[
          'Senza impegno',
          'Garanzia di 60 giorni sulla stima',
          'Dati mai ceduti a terzi',
        ].map((b) => (
          <li key={b} className="flex items-center gap-1.5">
            <LuCheck aria-hidden="true" className="h-3.5 w-3.5 text-lime-300" />
            {b}
          </li>
        ))}
      </ul>
      {status === 'error' && (
        <div
          role="alert"
          className="rounded-lg bg-red-50 p-4 text-sm text-red-800 dark:bg-red-950/40 dark:text-red-200"
        >
          <p>
            Il messaggio non è partito. Scrivimi direttamente su WhatsApp,
            rispondo lo stesso.
          </p>
          <WhatsAppButton
            where="form_error"
            className="mt-3 px-4 py-2 text-sm"
          />
        </div>
      )}
    </form>
  )
}
