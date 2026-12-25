import type { Metadata } from 'next'
import { MAIL } from '../../lib/site'

export const metadata: Metadata = {
  title: 'Kullanım şartları',
  description: 'We CaHan Auto sitesinin kullanımı ve sitedeki fiyatların niteliği.',
  alternates: { canonical: '/kullanim-sartlari' },
}

export default function Sartlar() {
  return (
    <article className="kap duz">
      <h1>Kullanım şartları</h1>
      <p className="tarih">Son güncelleme: 25 Aralık 2026</p>

      <h2>Site ne işe yarar</h2>
      <p>auto.wecahan.com, We CaHan Auto’nun hizmetlerini tanıtır ve ilk iletişimi kurar. Form doldurmanız sizi veya bizi bir sözleşmeyle bağlamaz.</p>

      <h2>Fiyatlar</h2>
      <p>Sitedeki fiyatlar paketlerin içeriği için geçerlidir ve KDV içermez. Kesin kapsam, fiyat ve teslim tarihi, iki tarafın onayladığı yazılı sözleşmede yer alır. Fiyatları değiştirebiliriz; imzalanmış sözleşmeler bundan etkilenmez.</p>

      <h2>Demo ve örnekler</h2>
      <p>Demodaki Harlı firması uydurmadır. Ekranlardaki müşteriler, tutarlar ve tarihler örnektir, gerçek bir firmanın sonucunu göstermez.</p>

      <h2>İçerik</h2>
      <p>Sitedeki metin, görsel ve tasarımlar We CaHan Auto’ya aittir. İzin almadan ticari amaçla kullanılamaz.</p>

      <h2>Dış bağlantılar</h2>
      <p>WhatsApp gibi dış hizmetlere geçtiğinizde o hizmetin kendi şartları geçerlidir.</p>

      <h2>Sorularınız</h2>
      <p><a href={`mailto:${MAIL}`}>{MAIL}</a> adresine yazabilirsiniz.</p>
    </article>
  )
}
