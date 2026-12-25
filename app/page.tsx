import type { Metadata } from 'next'
import Image from 'next/image'
import { BeklemeTahtasi } from '../components/BeklemeTahtasi'
import { IletisimFormu } from '../components/IletisimFormu'
import { DEMO_URL, MAIL, WHATSAPP, WHATSAPP_GORUNEN } from '../lib/site'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const adimlar = [
  ['Alıcı ürün seçip teklif ister', 'Katalogu Türkçe, İngilizce veya Arapça gezer, adetleri yazar, tek form gönderir.'],
  ['Talep listenize düşer', 'Satış ekibine e-posta ve Telegram’dan bildirim gider. Listede kimin ne kadardır beklediği görünür.'],
  ['Fiyatı girersiniz, belge hazır olur', 'Teklif belgesi alıcının dilinde hazırlanır ve panelden e-postayla gönderilir.'],
  ['Cevap gecikirse yönetici öğrenir', 'Başlangıç ayarı 2 saattir. Süreyi panelden değiştirebilirsiniz.'],
]

const satirlar: Array<[string, string, string]> = [
  ['Kime uygun', 'Sitesi çalışan firma', 'Sitesi olmayan veya eskiyen firma'],
  ['Teslim', '7 iş günü', '10 iş günü, ilk firmada 15'],
  ['Teklif formu', 'Mevcut sitenize eklenir', 'Yeni sitenin içinde gelir'],
  ['Katalog sitesi', 'Yok', '5 bölüm, 20 ürüne kadar, Türkçe, İngilizce ve Arapça'],
  ['Takip paneli', 'Var, 3 kullanıcı', 'Var, 3 kullanıcı'],
  ['Teklif belgesi', 'Alıcının dilinde', 'Alıcının dilinde'],
  ['Bildirim ve gecikme uyarısı', 'E-posta ve Telegram', 'E-posta ve Telegram'],
  ['Haftalık özet', 'Pazartesi sabahı', 'Pazartesi sabahı'],
]

const ekler = [
  ['Her ek 20 ürün', '2.000 TL'],
  ['Her ek dil', '3.000 TL'],
  ['WhatsApp’tan otomatik bildirim', '6.000 TL, Meta’nın mesaj ücreti ayrıca'],
  ['Muhasebe veya stok programı bağlantısı', '15.000 TL’den başlar'],
]

const sorular = [
  ['Sitemiz var, onu değiştirmek zorunda mıyız?', 'Hayır. Takip paketinde sitenize yalnızca teklif formunu ekleriz, geri kalanına dokunmayız.'],
  ['Ödeme nasıl yapılıyor?', 'Kurulum ücretinin yarısı işe başlarken, yarısı teslimde ödenir. Aylık ücret site yayına girince başlar.'],
  ['Teslim süresi ne zaman başlıyor?', 'Logo, ürün listesi, fotoğraflar ve iletişim bilgileri elimize geçince. Taslağı gördükten sonra 2 düzeltme turu hakkınız var.'],
  ['Alan adı kimin üzerine oluyor?', 'Sizin. Alan adını firmanız adına alırsınız, ücretini de siz ödersiniz.'],
  ['Referansınız var mı?', 'Bu paketi yeni çıkardık, henüz yok. İlk 3 firmanın fiyatı bu yüzden düşük. Karşılığında yazılı yorum ve logonuzu kullanma izni istiyoruz. Karar vermeden önce demoyu kendi telefonunuzdan deneyin.'],
  ['Paketlerde olmayan bir iş yaptırabilir miyiz?', 'Evet. Önce mevcut işleyişinizi inceleriz. Bu inceleme ücretlidir, işi bize yaptırırsanız ücreti toplamdan düşeriz.'],
]

export default function AnaSayfa() {
  return (
    <>
      <section className="giris kap">
        <h1>Teklif talebi 2 saat cevapsız kalırsa haberiniz olur</h1>
        <div className="giris-yan">
          <p>Üreticilere katalog sitesi ve teklif takip paneli kuruyoruz. Yurt içinden ve dışından gelen talepler tek listede toplanır, geciken olursa telefonunuza uyarı gelir.</p>
          <div className="dugmeler">
            <a className="dugme dugme-siyah" href={DEMO_URL} target="_blank" rel="noopener noreferrer">Demoyu deneyin</a>
            <a className="dugme dugme-cizgi" href="#paketler">Paketlere bakın</a>
          </div>
        </div>
        <BeklemeTahtasi />
      </section>

      <section className="calisma" id="nasil-calisir">
        <div className="kap">
          <h2>Alıcı kendi dilinde ister, siz Türkçe yönetirsiniz</h2>
          <div className="ekranlar">
            <figure className="ekran-site">
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                <Image src="/img/demo-site.jpg" alt="Demo katalog sitesinin Arapça ana sayfası" width={1374} height={790} sizes="(max-width: 860px) 100vw, 480px" />
              </a>
              <figcaption>Alıcının gördüğü site, burada Arapça</figcaption>
            </figure>
            <figure className="ekran-panel">
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">
                <Image className="genis" src="/img/demo-panel.jpg" alt="Takip panelinde bir talep: istenen ürünler, fiyatlar ve Arapça hazırlanan teklif belgesi" width={1374} height={790} sizes="760px" />
                <Image className="dar" src="/img/demo-panel-mobil.jpg" alt="Takip panelinde bir talebin ürünleri ve fiyatları" width={590} height={508} sizes="100vw" />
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
            Görüntüler <a href={DEMO_URL} target="_blank" rel="noopener noreferrer">çalışan demodan</a>. Harlı uydurma bir firmadır; müşteriler ve fiyatlar örnektir.
          </p>
        </div>
      </section>

      <section className="paketler kap" id="paketler">
        <h2>İki paket var, fark sitenizin olup olmaması</h2>
        <p className="kdv">Bütün tutarlara KDV eklenir.</p>
        <table>
          <thead>
            <tr>
              <td />
              <th scope="col">Takip</th>
              <th scope="col">Site + Takip</th>
            </tr>
          </thead>
          <tbody>
            <tr className="fiyat">
              <th scope="row">Kurulum</th>
              <td><b>10.000 TL</b><span>İlk 3 firma için. Sonra 15.000 TL</span></td>
              <td><b>15.000 TL</b><span>İlk 3 firma için. Sonra 25.000 TL</span></td>
            </tr>
            <tr className="fiyat">
              <th scope="row">Aylık</th>
              <td><b>1.500 TL</b><span>İlk 3 firma için. Sonra 2.500 TL</span></td>
              <td><b>1.500 TL</b><span>İlk 3 firma için. Sonra 2.500 TL</span></td>
            </tr>
            {satirlar.map(([ad, a, b]) => (
              <tr key={ad}><th scope="row">{ad}</th><td>{a}</td><td>{b}</td></tr>
            ))}
          </tbody>
        </table>
        <div className="paket-alt">
          <div>
            <h3>Aylık ücret neyi karşılar</h3>
            <p>Barındırma, yedekleme, güvenlik güncellemesi, arıza düzeltme, ayda 1 saate kadar küçük değişiklik ve 1 iş günü içinde yazılı destek.</p>
          </div>
          <div>
            <h3>İsterseniz eklenir</h3>
            <dl>
              {ekler.map(([k, v]) => (
                <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="sorular kap" id="sorular">
        <h2>Sık sorulanlar</h2>
        <div>
          {sorular.map(([s, c]) => (
            <details key={s}><summary>{s}</summary><p>{c}</p></details>
          ))}
        </div>
      </section>

      <section className="iletisim" id="iletisim">
        <div className="kap">
          <div className="iletisim-yan">
            <h2>Taleplerin nereye düştüğünü anlatın, size uygun paketi söyleyelim</h2>
            <p>Mesajınızı kurucularımız Can veya Hakan okur ve 1 iş günü içinde cevaplar. Form yerine doğrudan da yazabilirsiniz.</p>
            <ul>
              <li><a href={WHATSAPP} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span>{WHATSAPP_GORUNEN}</a></li>
              <li><a href={`mailto:${MAIL}`}><span>E-posta</span>{MAIL}</a></li>
            </ul>
          </div>
          <IletisimFormu />
        </div>
      </section>
    </>
  )
}
