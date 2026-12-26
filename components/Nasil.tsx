import Image from 'next/image'
import { demoYolu, sektorBul } from '../lib/sektorler'

const adimlar = [
  ['Alıcı ürün seçip teklif ister', 'Katalogu Türkçe, İngilizce veya Arapça gezer, adetleri yazar, tek form gönderir.'],
  ['Talep listenize düşer', 'Satış ekibine e-posta ve Telegram’dan bildirim gider. Listede kimin ne kadardır beklediği görünür.'],
  ['Fiyatı girersiniz, belge hazır olur', 'Teklif belgesi alıcının dilinde hazırlanır ve panelden e-postayla gönderilir.'],
  ['Cevap gecikirse yönetici öğrenir', 'Başlangıç ayarı 2 saattir. Süreyi panelden değiştirebilirsiniz.'],
]

export function Nasil({ yol }: { yol: string }) {
  const s = sektorBul(yol)!
  const demo = { href: demoYolu(yol), target: '_blank', rel: 'noopener' }
  return (
    <section className="calisma" id="nasil-calisir">
      <div className="kap">
        <h2>Alıcı kendi dilinde ister, siz Türkçe yönetirsiniz</h2>
        <div className="ekranlar">
          <figure className="ekran-site">
            <a {...demo}>
              <Image src={`/img/sektor/${yol}-ar.jpg`} alt={`${s.firma} demo sitesinin Arapça ana sayfası`} width={1280} height={800} sizes="(max-width: 860px) 100vw, 480px" />
            </a>
            <figcaption>Alıcının gördüğü site, burada Arapça</figcaption>
          </figure>
          <figure className="ekran-panel">
            <a {...demo}>
              <Image className="genis" src={`/img/sektor/${yol}-panel.jpg`} alt="Takip panelinde bir talep: istenen ürünler, fiyatlar ve Arapça hazırlanan teklif belgesi" width={1280} height={800} sizes="760px" />
              <Image className="dar" src={`/img/sektor/${yol}-panel-mobil.jpg`} alt="Takip panelinde bir talebin ürünleri ve fiyatları" width={780} height={860} sizes="100vw" />
            </a>
            <figcaption>Sizin gördüğünüz panel ve hazırlanan teklif belgesi</figcaption>
          </figure>
        </div>
        <ol className="adimlar">
          {adimlar.map(([b, m]) => (
            <li key={b}><h3>{b}</h3><p>{m}</p></li>
          ))}
        </ol>
        <p className="demo-not">
          Görüntüler <a {...demo}>çalışan demodan</a>. {s.firma} uydurma bir firmadır; müşteriler ve fiyatlar örnektir.
        </p>
      </div>
    </section>
  )
}
