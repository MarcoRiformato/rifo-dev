import {
  Casi,
  ChiSono,
  ComeFunziona,
  Contatti,
  Costo,
  Esclusiva,
  Faq,
  faq,
  Hero,
  NumeriClienti,
  Problemi,
  Servizi,
} from '@/components/Sections'
import { BarraScorrimento, Fondo } from '@/components/SfondoSezioni'
import { StrumentoAIHome } from '@/components/StrumentoAI'

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <BarraScorrimento />
      <Fondo tipo="hero">
        <Hero />
      </Fondo>
      <NumeriClienti />
      <Fondo tipo="problemi">
        <Problemi />
      </Fondo>
      <Fondo tipo="servizi">
        <Servizi />
      </Fondo>
      <Fondo tipo="casi">
        <Casi />
      </Fondo>
      <Fondo tipo="ai">
        <StrumentoAIHome />
      </Fondo>
      <Fondo tipo="come">
        <ComeFunziona />
      </Fondo>
      <Costo />
      <Esclusiva />
      <Fondo tipo="chi">
        <ChiSono />
      </Fondo>
      <Faq />
      <Contatti />
    </>
  )
}
