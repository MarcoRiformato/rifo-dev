import { type Metadata } from 'next'

import { Contatti } from '@/components/Sections'

export const metadata: Metadata = {
  title: 'Contatti',
  description:
    'Scrivimi su WhatsApp o lascia il numero: ti dico quante richieste di preventivo puoi aspettarti nella tua zona e a che costo.',
  alternates: { canonical: '/contatti' },
}

export default function ContattiPage() {
  return (
    <div className="-mt-8 sm:-mt-16">
      <Contatti source="contatti" />
    </div>
  )
}
