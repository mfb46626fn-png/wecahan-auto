import { IletisimFormu } from './IletisimFormu'
import { DOLAN_YER, KURULUS_ACIK, KURULUS_YERI, MAIL, WHATSAPP, WHATSAPP_GORUNEN } from '../lib/site'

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
  ['Her ek 20 ürün', '5.000 TL'],
  ['Her ek dil', '8.000 TL'],
  ['WhatsApp’tan otomatik bildirim', '15.000 TL, Meta’nın mesaj ücreti ayrıca'],
  ['Muhasebe veya stok programı bağlantısı', '40.000 TL’den başlar'],
]

const sorular = [
  ['Sektörümüz listede yok, sistem bize uyar mı?', 'Müşteriniz önce keşif, teklif ya da bilgi istiyorsa uyar. Panel aynı kalır; aşamalar, form soruları ve metinler sizin işinize göre girilir.'],
  ['Sitemiz var, onu değiştirmek zorunda mıyız?', 'Hayır. Takip paketinde sitenize yalnızca teklif formunu ekleriz, geri kalanına dokunmayız.'],
  ['Ödeme nasıl yapılıyor?', 'Kurulum ücretinin yarısı işe başlarken, yarısı teslimde ödenir. Aylık ücret site yayına girince başlar.'],
  ['Teslim süresi ne zaman başlıyor?', 'Logo, ürün listesi, fotoğraflar ve iletişim bilgileri elimize geçince. Taslağı gördükten sonra 2 düzeltme turu hakkınız var.'],
  ['Alan adı kimin üzerine oluyor?', 'Sizin. Alan adını firmanız adına alırsınız, ücretini de siz ödersiniz.'],
  ...(KURULUS_ACIK
    ? [['Referansınız var mı?', `Bu paketi yeni çıkardık, ${DOLAN_YER ? 'referanslarımız yeni oluşuyor' : 'henüz yok'}. İlk ${KURULUS_YERI} firmanın fiyatı bu yüzden düşük. Karşılığında yazılı yorum ve logonuzu kullanma izni istiyoruz. Karar vermeden önce hazır demolardan birini kendi telefonunuzdan deneyin.`]]
    : []),
  ['Paketlerde olmayan bir iş yaptırabilir miyiz?', 'Evet. Önce mevcut işleyişinizi inceleriz. Bu inceleme ücretlidir, işi bize yaptırırsanız ücreti toplamdan düşeriz.'],
]

function Fiyat({ simdi, sonra, ek }: { simdi: string; sonra: string; ek?: string }) {
  return KURULUS_ACIK ? (
    <td><b>{simdi} TL{ek}</b><span>{KURULUS_YERI + 1}. firmadan itibaren {sonra} TL</span></td>
  ) : (
    <td><b>{sonra} TL{ek}</b></td>
  )
}

export function Paketler() {
  return (
    <section className="paketler kap" id="paketler">
      <h2>İki paket var, fark sitenizin olup olmaması</h2>
      {KURULUS_ACIK && (
        <div className="kurulus">
          <div className="yerler" aria-hidden="true">
            {Array.from({ length: KURULUS_YERI }, (_, i) => <i key={i} className={i < DOLAN_YER ? 'dolu' : ''}>{i + 1}</i>)}
          </div>
          <div>
            <h3>Bu fiyatlar ilk {KURULUS_YERI} firma için, {KURULUS_YERI - DOLAN_YER} yer boş</h3>
            <p>Paketi yeni çıkardık, ilk firmalarla düşük fiyata başlıyoruz. Yerler dolunca yeni gelenler tablodaki normal fiyattan başlar.</p>
          </div>
        </div>
      )}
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
            <th scope="row">Kurulum, bir kez</th>
            <Fiyat simdi="20.000" sonra="30.000" />
            <Fiyat simdi="30.000" sonra="50.000" />
          </tr>
          <tr className="fiyat">
            <th scope="row">Aylık</th>
            <Fiyat simdi="2.500" sonra="3.500" />
            <Fiyat simdi="2.500" sonra="3.500" />
          </tr>
          {satirlar.map(([ad, a, b]) => (
            <tr key={ad}><th scope="row">{ad}</th><td>{a}</td><td>{b}</td></tr>
          ))}
        </tbody>
      </table>
      <p className="kdv">Bütün tutarlara KDV eklenir.</p>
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
  )
}

export function Sorular() {
  return (
    <section className="sorular kap" id="sorular">
      <h2>Sık sorulanlar</h2>
      <div>
        {sorular.map(([s, c]) => (
          <details key={s}><summary>{s}</summary><p>{c}</p></details>
        ))}
      </div>
    </section>
  )
}

export function Iletisim({ sektor }: { sektor?: string }) {
  return (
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
        <IletisimFormu sektor={sektor} />
      </div>
    </section>
  )
}
