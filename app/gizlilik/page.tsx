import type { Metadata } from 'next'
import { MAIL } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Gizlilik',
  description: 'We CaHan Auto sitesinde hangi bilgilerin neden alındığı ve nasıl sildirileceği.',
  alternates: { canonical: '/gizlilik' },
}

export default function Gizlilik() {
  return (
    <article className="kap duz">
      <h1>Gizlilik ve KVKK aydınlatma metni</h1>
      <p className="tarih">Son güncelleme: 26 Aralık 2026</p>
      <p>Bu metin, auto.wecahan.com adresinde bize verdiğiniz bilgilerle ne yaptığımızı anlatır. Veri sorumlusu We CaHan Auto’dur. Bize <a href={`mailto:${MAIL}`}>{MAIL}</a> adresinden ulaşabilirsiniz.</p>

      <h2>Hangi bilgileri alıyoruz</h2>
      <p>İletişim formunda adınızı, firmanızı, e-posta adresinizi, isterseniz telefonunuzu, sektörünüzü, seçtiğiniz paketi ve mesajınızı alırız. WhatsApp veya e-postayla yazarsanız o yazışmadaki bilgileri görürüz.</p>

      <h2>Neden alıyoruz</h2>
      <p>Mesajınızı cevaplamak, teklif hazırlamak ve anlaşırsak işi yürütmek için. Hukuki sebep, bir sözleşmenin kurulması için gerekli olması ve taleplere cevap vermekteki meşru menfaatimizdir. Bilgilerinizi satmayız, reklam için başkasına vermeyiz.</p>

      <h2>Kimlerle paylaşılıyor</h2>
      <p>Form kayıtları, siteyi barındıran ve mesajları bize ileten hizmet sağlayıcıların sistemlerinden geçer. Bu sistemlerin sunucuları yurt dışında olabilir. Yetkili bir kurum yasal olarak isterse bilgi vermek zorundayız.</p>

      <h2>Ne kadar saklıyoruz</h2>
      <p>Birlikte çalışmazsak kaydınızı en geç 1 yıl içinde sileriz. Çalışırsak sözleşme ve vergi mevzuatının istediği süre boyunca saklarız.</p>

      <h2 id="cerezler">Çerezler ve ölçüm</h2>
      <p>Google Analytics ve Microsoft Clarity yalnızca “Kabul et” derseniz yüklenir. Clarity, sayfadaki kaydırma ve tıklamaları kaydeder. Reddederseniz site aynı şekilde çalışır. Tercihinizi sayfanın altındaki “Çerez tercihi” düğmesinden değiştirebilirsiniz.</p>

      <h2>Haklarınız</h2>
      <p>KVKK’nın 11. maddesine göre hakkınızda hangi bilgiyi tuttuğumuzu sorabilir, düzeltilmesini veya silinmesini isteyebilir, işlenmesine itiraz edebilirsiniz. <a href={`mailto:${MAIL}`}>{MAIL}</a> adresine yazmanız yeterlidir, en geç 30 gün içinde cevaplarız.</p>
    </article>
  )
}
