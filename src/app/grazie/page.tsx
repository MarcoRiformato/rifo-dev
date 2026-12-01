import { type Metadata } from 'next'

import { SimpleLayout } from '@/components/SimpleLayout'
import { WhatsAppButton } from '@/components/WhatsApp'

export const metadata: Metadata = {
  title: 'Richiesta ricevuta',
  robots: { index: false },
}

export default function Grazie() {
  return (
    <SimpleLayout
      title="Ricevuto, ti richiamo io."
      intro="Ho il tuo numero. Se nel frattempo vuoi mandarmi foto dei tuoi lavori o il link del tuo sito, scrivimi su WhatsApp: così arrivo alla chiamata già preparato."
    >
      <WhatsAppButton where="grazie" />
    </SimpleLayout>
  )
}
