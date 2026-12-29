import type { Metadata } from 'next'
import { BeklemeTahtasi } from '../components/BeklemeTahtasi'
import { Iletisim, Paketler, Sorular } from '../components/Bolumler'
import { Nasil } from '../components/Nasil'
import { SektorSecici } from '../components/SektorSecici'
import { HIZMETLER } from '../lib/hizmetler'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function AnaSayfa() {
  return (
    <>
      <section className="giris kap">
        <h1>Teklif talebi 2 saat cevapsız kalırsa haberiniz olur</h1>
        <div className="giris-yan">
          <p>İşi keşif, teklif ya da başvuruyla ilerleyen firmalara takip paneli kuruyoruz. Talepler tek listede toplanır, geciken olursa telefonunuza uyarı gelir.</p>
          <div className="dugmeler">
            <a className="dugme dugme-siyah" href="#sektorler">Sektör seçin</a>
            <a className="dugme dugme-cizgi" href="#paketler">Paketlere bakın</a>
          </div>
        </div>
        <BeklemeTahtasi />
      </section>

      <section className="hizmetler kap" id="sektorler">
        <h2>Cevabı bekleyen müşteri çoksa işinize yarar</h2>
        <ul>
          {HIZMETLER.map((h) => (
            <li key={h.yol}><a href={`/${h.yol}`}><b>{h.ad}</b><span>{h.ozet}</span></a></li>
          ))}
        </ul>
      </section>

      <section className="demolar kap" id="demolar">
        <h2>Üreticiyseniz demoyu kendi telefonunuzdan deneyin</h2>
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
