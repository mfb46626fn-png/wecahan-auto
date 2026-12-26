import { NextRequest, NextResponse } from 'next/server'

const metin = (v: unknown, sinir: number) => (typeof v === 'string' ? v.trim().slice(0, sinir) : '')

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ ok: false, message: 'Geçersiz istek.' }, { status: 400 })
  }

  // Botların doldurduğu gizli alan: sessizce kabul edilmiş gibi yanıtla, iletme.
  if (metin(body.website, 200)) return NextResponse.json({ ok: true })

  const fullName = metin(body.fullName, 80)
  const workEmail = metin(body.workEmail, 120)
  if (!fullName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail) || body.consent !== true) {
    return NextResponse.json({ ok: false, message: 'Ad, e-posta ve onay gerekli.' }, { status: 400 })
  }

  const url = process.env.N8N_WEBHOOK_URL
  if (!url) {
    console.error('[form] N8N_WEBHOOK_URL tanımlı değil, talep iletilemedi.')
    return NextResponse.json({ ok: false, message: 'Mesaj iletilemedi.' }, { status: 502 })
  }

  // Alan adları mevcut n8n akışıyla aynı kalmalı.
  const payload = {
    timestamp: new Date().toISOString(),
    siteFamily: 'tr',
    sourceUrl: metin(body.sourceUrl, 300) || 'unknown',
    formName: 'teklif_hatti',
    fullName,
    workEmail,
    phone: metin(body.phone, 30),
    company: metin(body.company, 100),
    country: '',
    sector: metin(body.sector, 60),
    inquiryType: metin(body.inquiryType, 60),
    message: metin(body.message, 2000),
    consent: 'Yes',
  }

  try {
    const cevap = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(9000),
    })
    if (!cevap.ok) throw new Error(`n8n ${cevap.status}`)
    return NextResponse.json({ ok: true })
  } catch (err) {
    // Ziyaretçiye "ulaştı" demiyoruz: form, WhatsApp ve e-postaya yönlendirir.
    console.error('[form] iletilemedi:', err instanceof Error ? err.message : err)
    return NextResponse.json({ ok: false, message: 'Mesaj iletilemedi.' }, { status: 502 })
  }
}
