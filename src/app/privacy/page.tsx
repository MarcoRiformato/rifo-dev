import { type Metadata } from 'next'

import { Container } from '@/components/Container'

export const metadata: Metadata = {
  title: 'Informativa privacy',
  alternates: { canonical: '/privacy' },
}

// shortcut: minimal GDPR notice for the contact form; have it reviewed (or replaced with iubenda) before going live.
export default function Privacy() {
  return (
    <Container className="mt-10 sm:mt-14">
      <div className="prose max-w-3xl dark:prose-invert">
        <h1>Informativa privacy</h1>
        <p>
          Titolare del trattamento: Marco Riformato, P.IVA 07335600487. Per
          qualsiasi richiesta sui tuoi dati puoi scrivermi a{' '}
          <a href="mailto:marco.riformato@gmail.com">
            marco.riformato@gmail.com
          </a>{' '}
          o su WhatsApp al 388 568 6658.
        </p>
        <h2>Quali dati raccolgo</h2>
        <p>
          Con il modulo di contatto raccolgo nome, settore della tua impresa,
          numero di telefono e il messaggio che scegli di scrivere. Se mi scrivi
          su WhatsApp, tratto i dati che mi invii lì.
        </p>
        <h2>Perché</h2>
        <p>
          Solo per ricontattarti e risponderti sulla tua richiesta (art. 6.1.b
          GDPR, misure precontrattuali richieste da te). Non vendo e non cedo i
          tuoi dati a nessuno.
        </p>
        <h2>Per quanto tempo</h2>
        <p>
          Conservo i dati per il tempo necessario a gestire la richiesta e, se
          lavoriamo insieme, per gli obblighi di legge.
        </p>
        <h2>Statistiche</h2>
        <p>
          Il sito usa Google Analytics, Microsoft Clarity e Hotjar per capire come viene usato
          (pagine viste, clic sui pulsanti). Questi servizi possono usare
          cookie.
        </p>
        <h2>I tuoi diritti</h2>
        <p>
          Puoi chiedere in ogni momento di vedere, correggere o cancellare i
          tuoi dati, e puoi fare reclamo al Garante per la protezione dei dati
          personali.
        </p>
      </div>
    </Container>
  )
}
