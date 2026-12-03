'use client'

// One feature at a time: the card drops in from above with its worked example and chart,
// the next one peeks underneath, and you click to move on.
import { useRef, useState } from 'react'
import { LuArrowLeft, LuArrowRight, LuCheck } from 'react-icons/lu'

import { funzioni } from '@/components/strumento-funzioni'
import { track, WhatsAppButton } from '@/components/WhatsApp'

export function FunzioniInSequenza() {
  const [i, setI] = useState(0)
  const [visti, setVisti] = useState(1)
  const scheda = useRef<HTMLDivElement>(null)
  const f = funzioni[i]
  const dopo = funzioni[i + 1]

  function vai(n: number) {
    setI(n)
    setVisti((v) => Math.max(v, n + 1))
    track('strumento_funzione', { n: n + 1 })
    const top = scheda.current?.getBoundingClientRect().top ?? 0
    if (top < 0)
      scheda.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    // data-nascondi-adesivo: the call sticker hides while this is on screen
    <div className="mt-8" data-nascondi-adesivo>
      <ol className="flex flex-wrap gap-2">
        {funzioni.map(({ icon: I, breve }, n) => (
          <li key={breve} className="flex-none">
            <button
              type="button"
              onClick={() => vai(n)}
              aria-current={n === i ? 'step' : undefined}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
                n === i
                  ? 'border-lime-300 bg-lime-300 font-semibold text-black'
                  : n < visti
                    ? 'border-lime-300/30 text-zinc-200 hover:border-lime-300/60'
                    : 'border-white/10 text-zinc-500 hover:border-white/30 hover:text-zinc-300'
              }`}
            >
              {n < visti && n !== i ? (
                <LuCheck aria-hidden="true" className="h-4 w-4 text-lime-300" />
              ) : (
                <I aria-hidden="true" className="h-4 w-4" />
              )}
              {breve}
            </button>
          </li>
        ))}
      </ol>
      <div className="mt-3 flex items-center gap-3">
        <span className="font-mono text-xs whitespace-nowrap text-zinc-400">
          {i + 1} di {funzioni.length}
        </span>
        <span className="h-1 flex-1 rounded-full bg-white/10">
          <span
            className="block h-1 rounded-full bg-lime-300 transition-all duration-500"
            style={{ width: `${((i + 1) / funzioni.length) * 100}%` }}
          />
        </span>
      </div>

      <div ref={scheda} className="scroll-mt-24 pt-5">
        <article
          key={i}
          aria-live="polite"
          className="relative grid gap-6 rounded-2xl border border-white/10 bg-zinc-900 p-5 shadow-2xl shadow-black/40 motion-safe:animate-atterra sm:p-7 lg:grid-cols-[1.1fr_1fr] lg:items-center"
        >
          <div>
            <span
              aria-hidden="true"
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lime-300/10 text-lime-300 ring-1 ring-lime-300/25"
            >
              <f.icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {f.titolo}
            </h3>
            <p className="mt-2 text-base text-zinc-400">{f.testo}</p>
            <div className="mt-5 rounded-xl border-l-2 border-lime-300 bg-white/[0.04] p-4">
              <p className="font-mono text-[11px] tracking-wide text-lime-300 uppercase">
                Esempio pratico
              </p>
              <p className="mt-1.5 text-base text-zinc-300">{f.esempio}</p>
            </div>
          </div>
          <figure className="rounded-xl border border-white/10 bg-[#0d0e11] p-4 sm:p-5">
            {f.grafico}
            <figcaption className="mt-3 text-right font-mono text-[10px] text-zinc-600">
              esempio
            </figcaption>
          </figure>
        </article>
        {dopo && (
          <button
            type="button"
            onClick={() => vai(i + 1)}
            className="mx-4 -mt-2 flex w-[calc(100%-2rem)] items-center gap-2 rounded-b-2xl border border-t-0 border-white/10 bg-white/[0.02] px-5 pt-4 pb-3 text-left text-sm text-zinc-500 transition hover:text-zinc-300"
          >
            <dopo.icon aria-hidden="true" className="h-4 w-4" />
            Dopo: {dopo.titolo}
          </button>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={() => vai(i - 1)}
          disabled={i === 0}
          className="inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-zinc-300 transition hover:text-white disabled:invisible"
        >
          <LuArrowLeft aria-hidden="true" className="h-4 w-4" /> Indietro
        </button>
        {dopo ? (
          <button
            type="button"
            onClick={() => vai(i + 1)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-base font-semibold text-black transition hover:bg-zinc-200"
          >
            Prossima funzione{' '}
            <LuArrowRight aria-hidden="true" className="h-4 w-4" />
          </button>
        ) : (
          <WhatsAppButton where="strumento-funzioni-fine">
            Voglio lo strumento per la mia attività
          </WhatsAppButton>
        )}
      </div>
    </div>
  )
}
