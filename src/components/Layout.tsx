import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Tracciamento } from '@/components/Tracciamento'
import { AdesivoChiamata, WhatsAppFloating } from '@/components/WhatsApp'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* dashboard backdrop: faint grid fading out below the fold */}
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[48rem]"
      />
      <div className="relative isolate flex w-full flex-col">
        <Header />
        <main className="flex-auto">{children}</main>
        <Footer />
      </div>
      <WhatsAppFloating />
      <AdesivoChiamata />
      <Tracciamento />
    </>
  )
}
