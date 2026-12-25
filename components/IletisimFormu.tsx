'use client'

import { useState } from 'react'
import { MAIL, WHATSAPP } from '../lib/site'

type Durum = 'bos' | 'gidiyor' | 'gitti' | 'hata'

export function IletisimFormu() {
  const [durum, setDurum] = useState<Durum>('bos')

  async function gonder(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const v = Object.fromEntries(new FormData(form)) as Record<string, string>
    setDurum('gidiyor')
    try {
      const cevap = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...v, consent: true, sourceUrl: window.location.href }),
      })
      const sonuc = (await cevap.json()) as { ok?: boolean }
      if (!cevap.ok || !sonuc.ok) throw new Error()
      form.reset()
      setDurum('gitti')
    } catch {
      setDurum('hata')
    }
  }

  if (durum === 'gitti') {
    return (
      <div className="form sonuc" role="status">
        <h3>Mesajınız bize ulaştı</h3>
        <p>1 iş günü içinde yazdığınız adresten döneriz.</p>
        <button type="button" className="metin-dugme" onClick={() => setDurum('bos')}>Yeni mesaj yazın</button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={gonder}>
      <label>Ad soyad<input name="fullName" required maxLength={80} autoComplete="name" /></label>
      <label>Firma<input name="company" required maxLength={100} autoComplete="organization" /></label>
      <label>E-posta<input name="workEmail" type="email" required maxLength={120} autoComplete="email" /></label>
      <label>Telefon, isterseniz<input name="phone" type="tel" maxLength={30} autoComplete="tel" /></label>
      <label className="tam">Hangi paket
        <select name="inquiryType" defaultValue="Emin değilim">
          <option>Emin değilim</option>
          <option>Takip</option>
          <option>Site + Takip</option>
          <option>Başka bir iş</option>
        </select>
      </label>
      <label className="tam">Teklif talepleri şu an size nasıl geliyor?
        <textarea name="message" rows={4} maxLength={2000} placeholder="Örneğin: e-posta ve WhatsApp’tan, iki kişi bakıyor" />
      </label>
      <div className="tuzak" aria-hidden="true">
        <label>Bu alanı boş bırakın<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <label className="tam onay">
        <input type="checkbox" name="consent" required />
        <span><a href="/gizlilik" target="_blank">Gizlilik metnini</a> okudum, bu talep için benimle iletişime geçebilirsiniz.</span>
      </label>
      <div className="tam form-alt">
        <button className="dugme dugme-siyah" disabled={durum === 'gidiyor'}>
          {durum === 'gidiyor' ? 'Gönderiliyor' : 'Mesajı gönder'}
        </button>
        {durum === 'hata' && (
          <p role="alert">
            Mesaj gönderilemedi, yazdıklarınız duruyor. Tekrar deneyin ya da{' '}
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp’tan</a> veya{' '}
            <a href={`mailto:${MAIL}`}>{MAIL}</a> adresinden yazın.
          </p>
        )}
      </div>
    </form>
  )
}
