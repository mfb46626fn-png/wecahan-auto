import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import '@fontsource-variable/sofia-sans/wght.css'
import '@fontsource-variable/sofia-sans-semi-condensed/wght.css'
import './globals.css'
import { Header } from '../components/Header'
import { Footer } from '../components/Footer'
import { Analytics } from '../components/Analytics'
import { SITE_URL } from '../lib/site'

const baslik = 'We CaHan Auto | Keşif, teklif ve başvuru takibi'
const aciklama =
  'Güneş enerjisi, şarj istasyonu, klinik ve üretici firmalar için takip paneli. Talepler tek listede toplanır, 2 saat cevapsız kalırsa size haber gelir.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: baslik, template: '%s | We CaHan Auto' },
  description: aciklama,
  openGraph: { title: baslik, description: aciklama, url: '/', siteName: 'We CaHan Auto', locale: 'tr_TR', type: 'website' },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = { themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="tr">
      <body>
        <a className="atla" href="#icerik">İçeriğe geç</a>
        <Header />
        <main id="icerik">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
