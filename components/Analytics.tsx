'use client'

import Script from 'next/script'
import { useEffect, useState } from 'react'
import { CLARITY_ID, GA_ID } from '../lib/site'

const ANAHTAR = 'wch-olcum'
type Tercih = 'evet' | 'hayir' | 'sorulmadi'

function oku(): Tercih {
  try {
    const v = localStorage.getItem(ANAHTAR)
    return v === 'evet' || v === 'hayir' ? v : 'sorulmadi'
  } catch {
    return 'sorulmadi'
  }
}

/** Ziyaret ölçümü yalnızca ziyaretçi kabul ederse yüklenir. */
export function Analytics() {
  const [tercih, setTercih] = useState<Tercih | null>(null)

  useEffect(() => {
    setTercih(oku())
    const tekrarSor = () => setTercih('sorulmadi')
    window.addEventListener('wch-cerez', tekrarSor)
    return () => window.removeEventListener('wch-cerez', tekrarSor)
  }, [])

  function sec(v: 'evet' | 'hayir') {
    const oncekiEvet = oku() === 'evet'
    try {
      localStorage.setItem(ANAHTAR, v)
    } catch {}
    setTercih(v)
    if (v === 'hayir' && oncekiEvet) window.location.reload()
  }

  return (
    <>
      {tercih === 'sorulmadi' && (
        <div className="cerez" role="region" aria-label="Çerez tercihi">
          <p>
            Hangi bölümlerin okunduğunu görmek için ölçüm çerezleri kullanmak istiyoruz.{' '}
            <a href="/gizlilik#cerezler">Ayrıntılar</a>
          </p>
          <div>
            <button type="button" onClick={() => sec('hayir')}>Reddet</button>
            <button type="button" onClick={() => sec('evet')}>Kabul et</button>
          </div>
        </div>
      )}
      {tercih === 'evet' && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
          <Script id="clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${CLARITY_ID}");`}
          </Script>
        </>
      )}
    </>
  )
}

export function CerezTercihi() {
  return (
    <button type="button" className="metin-dugme" onClick={() => window.dispatchEvent(new Event('wch-cerez'))}>
      Çerez tercihi
    </button>
  )
}
