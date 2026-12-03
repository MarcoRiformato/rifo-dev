import { ImageResponse } from 'next/og'

// edge: the Node prerender of next/og fails on Windows ("Invalid URL" loading its font).
export const runtime = 'edge'
export const alt =
  'Marco Riformato: richieste di preventivo vere, a un costo chiaro'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: '#18181b',
          color: '#fafafa',
        }}
      >
        <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>
          Ti porto richieste di preventivo vere, a un costo chiaro.
        </div>
        <div style={{ marginTop: 36, fontSize: 32, color: '#a1a1aa' }}>
          Serramenti · Ristrutturazioni · Edilizia · Cucine · Bagni
        </div>
        <div style={{ marginTop: 48, fontSize: 30, color: '#2dd4bf' }}>
          Marco Riformato · rifo-dev.it
        </div>
      </div>
    ),
    size,
  )
}
