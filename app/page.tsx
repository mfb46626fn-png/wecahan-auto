import type { Metadata } from 'next'
import { BeklemeTahtasi } from '../components/BeklemeTahtasi'
import { Iletisim, Paketler, Sorular } from '../components/Bolumler'
import { Nasil } from '../components/Nasil'
import { SektorSecici } from '../components/SektorSecici'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function AnaSayfa() {
  return (
    <>
      <section className="giris kap">
        <h1>Teklif talebi 2 saat cevapsız kalırsa haberiniz olur</h1>
        <div className="giris-yan">
          <p>Fiyatı teklifle verilen her üründe çalışır. Üreticilere katalog sitesi ve teklif takip paneli kuruyoruz; talepler tek listede toplanır, geciken olursa telefonunuza uyarı gelir.</p>
          <div className="dugmeler">
            <a className="dugme dugme-siyah" href="#demolar">Demonuzu seçin</a>
            <a className="dugme dugme-cizgi" href="#paketler">Paketlere bakın</a>
          </div>
        </div>
        <BeklemeTahtasi />
      </section>

      <section className="demolar kap" id="demolar">
        <h2>Sektörünüzü seçin, demoyu kendi telefonunuzdan deneyin</h2>
        <SektorSecici />
        <p className="demolar-not">Sektörünüz burada yoksa da olur: panel aynı kalır, ürünler ve ölçüler sizin işinize göre girilir.</p>
      </section>

      <Nasil yol="plastik-ambalaj" />
      <Paketler />
      <Sorular />
      <Iletisim />
    </>
  )
}
