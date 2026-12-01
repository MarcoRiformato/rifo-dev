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
  Problemi,
  Servizi,
} from '@/components/Sections'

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
      <Hero />
      <Problemi />
      <Servizi />
      <Casi />
      <ComeFunziona />
      <Costo />
      <Esclusiva />
      <ChiSono />
      <Faq />
      <Contatti />
    </>
  )
}
