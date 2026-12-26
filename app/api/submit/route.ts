import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { MAIL } from '../../../lib/site'

const metin = (v: unknown, sinir: number) => (typeof v === 'string' ? v.trim().slice(0, sinir) : '')
const tekSatir = (v: unknown, sinir: number) => metin(v, sinir).replace(/\s+/g, ' ')

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Geçersiz istek.' }, { status: 400 })
  }

  // Botların doldurduğu gizli alan: sessizce kabul edilmiş gibi yanıtla, iletme.
  if (metin(body.website, 200)) return NextResponse.json({ ok: true })

  const ad = tekSatir(body.fullName, 80)
  const eposta = tekSatir(body.workEmail, 120)
  if (!ad || !/^[^\s@,;<>"]+@[^\s@,;<>"]+\.[^\s@,;<>"]+$/.test(eposta) || body.consent !== true) {
    return NextResponse.json({ ok: false, message: 'Ad, e-posta ve onay gerekli.' }, { status: 400 })
  }

  // Talebi gönderen Gmail hesabı ve o hesabın uygulama şifresi. Google şifreyi boşluklu gösterir, boşluksuz kullanılır.
  const hesap = process.env.GMAIL_USER?.trim()
  const sifre = process.env.GMAIL_APP_PASSWORD?.replace(/\s/g, '')
  if (!hesap || !sifre) {
    console.error('[form] GMAIL_USER ya da GMAIL_APP_PASSWORD tanımlı değil, talep iletilemedi.')
    return NextResponse.json({ ok: false, message: 'Mesaj iletilemedi.' }, { status: 502 })
  }

  const firma = tekSatir(body.company, 100)
  const satirlar = [
    ['Ad soyad', ad],
    ['Firma', firma],
    ['E-posta', eposta],
    ['Telefon', tekSatir(body.phone, 30)],
    ['Sektör', tekSatir(body.sector, 60)],
    ['Paket', tekSatir(body.inquiryType, 60)],
    ['Sayfa', tekSatir(body.sourceUrl, 300)],
  ]

  try {
    const posta = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: { user: hesap, pass: sifre },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 8000,
    })
    // Gmail mesajı kabul etmezse sendMail hata verir; "ulaştı" yazısı yalnızca kabulden sonra çıkar.
    await posta.sendMail({
      from: { name: 'We CaHan Auto site formu', address: hesap },
      to: [...new Set([MAIL, hesap])],
      replyTo: { name: ad, address: eposta },
      subject: `Siteden yeni talep: ${firma || ad}`,
      text:
        satirlar.map(([baslik, deger]) => `${baslik}: ${deger || 'yazılmadı'}`).join('\n') +
        `\n\nMesaj:\n${metin(body.message, 2000) || 'yazılmadı'}\n\nBu maili yanıtlarsanız cevabınız doğrudan müşteriye gider.`,
    })
    return NextResponse.json({ ok: true })
  } catch (err) {
    // Ziyaretçiye "ulaştı" demiyoruz: form, WhatsApp ve e-postaya yönlendirir.
    console.error('[form] iletilemedi:', err instanceof Error ? err.message : err)
    return NextResponse.json({ ok: false, message: 'Mesaj iletilemedi.' }, { status: 502 })
  }
}
