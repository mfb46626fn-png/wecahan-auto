'use client'

import { useEffect, useRef, useState } from 'react'

const TOPLAM = 180 // 09.00 - 12.00, dakika
const SINIR = 120
const SON = 130

const ZAMAN: Array<{ geldi: number; cevap: number | null }> = [
  { geldi: 5, cevap: null },
  { geldi: 20, cevap: 65 },
  { geldi: 90, cevap: null },
]
const KARISIK: [string, string][] = [['Çatı GES keşfi', 'Konya'], ['Diş başvurusu', 'Almanya'], ['Site otoparkı şarjı', 'Ankara']]

const saat = (dk: number) => `${String(9 + Math.floor(dk / 60)).padStart(2, '0')}.${String(dk % 60).padStart(2, '0')}`
const sure = (dk: number) =>
  dk < 60 ? `${dk} dk` : `${Math.floor(dk / 60)} sa${dk % 60 ? ` ${dk % 60} dk` : ''}`
const yuzde = (dk: number) => `${(dk / TOPLAM) * 100}%`

export function BeklemeTahtasi({ talepler = KARISIK, dipnot = 'Kayıtlar örnektir.' }: { talepler?: [string, string][]; dipnot?: string }) {
  const TALEPLER = ZAMAN.map((z, i) => ({ ...z, firma: talepler[i][0], ulke: talepler[i][1] }))
  const [t, setT] = useState(100)
  const elle = useRef(false)

  // Sayfa açılınca saat bir kez 10.40'tan 11.10'a yürür; ziyaretçi dokunursa durur.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setT(SON)
      return
    }
    let kare = 0
    const bekle = setTimeout(() => {
      const bas = performance.now()
      const adim = (simdi: number) => {
        if (elle.current) return
        const p = Math.min(1, (simdi - bas) / 2600)
        setT(Math.round(100 + (SON - 100) * p))
        if (p < 1) kare = requestAnimationFrame(adim)
      }
      kare = requestAnimationFrame(adim)
    }, 1100)
    return () => {
      clearTimeout(bekle)
      cancelAnimationFrame(kare)
    }
  }, [])

  const gec = TALEPLER.find((q) => q.cevap === null && t - q.geldi >= SINIR)

  return (
    <div className="tahta">
      <div className="tahta-satir tahta-saat">
        <label htmlFor="saat">
          Saat <b>{saat(t)}</b>
        </label>
        <div className="serit">
          <input
            id="saat"
            type="range"
            min={0}
            max={TOPLAM}
            value={t}
            aria-valuetext={saat(t)}
            onPointerDown={() => (elle.current = true)}
            onChange={(e) => {
              elle.current = true
              setT(Number(e.target.value))
            }}
          />
          <div className="saatler" aria-hidden="true">
            <span>09.00</span><span>10.00</span><span>11.00</span><span>12.00</span>
          </div>
        </div>
      </div>

      <ul>
        {TALEPLER.map((q) => {
          const geldi = t >= q.geldi
          const bitti = q.cevap !== null && t >= q.cevap
          const uc = bitti ? q.cevap! : t
          const gecen = Math.max(0, uc - q.geldi)
          const gecikti = geldi && !bitti && gecen >= SINIR
          const durum = !geldi ? 'bos' : bitti ? 'bitti' : gecikti ? 'gecikti' : 'bekliyor'
          const disarda = bitti || (geldi && gecen < 45) // yazı çubuğa sığmaz, yanına geçer
          const yazi = !geldi
            ? 'henüz gelmedi'
            : bitti
              ? `${sure(gecen)} sonra cevaplandı`
              : `${sure(gecen)} bekliyor`
          return (
            <li key={q.geldi} className={`tahta-satir ${durum}`}>
              <div className="kim">
                <b>{q.firma}</b> <span>{q.ulke}</span>
              </div>
              <div className="serit">
                <i className="cubuk" style={{ left: yuzde(q.geldi), width: yuzde(gecen) }} />
                <i className="ibre" style={{ left: yuzde(t) }} />
                <em className={disarda ? 'disarda' : ''} style={{ left: yuzde(disarda ? uc : q.geldi) }}>{yazi}</em>
              </div>
            </li>
          )
        })}
      </ul>

      <div className="tahta-alt">
        <div className={`uyari ${gec ? 'acik' : ''}`} role="status">
          {gec ? (
            <>
              <b>{gec.firma} 2 saattir cevap bekliyor</b>
              <span>Yöneticinin telefonuna {saat(gec.geldi + SINIR)}’te giden uyarı</span>
            </>
          ) : (
            <>
              <b>Geciken talep yok</b>
              <span>Saati ileri sürükleyin, 2 saat dolunca ne olduğunu görün</span>
            </>
          )}
        </div>
        <p>{dipnot}</p>
      </div>
    </div>
  )
}
