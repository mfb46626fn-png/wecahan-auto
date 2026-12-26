'use client'

import Image from 'next/image'
import { useState } from 'react'
import { SEKTORLER, demoYolu } from '../lib/sektorler'

export function SektorSecici() {
  const [i, setI] = useState(0)
  const s = SEKTORLER[i]

  return (
    <div className="secici">
      <ul className="secici-liste">
        {SEKTORLER.map((q, k) => (
          <li key={q.yol}>
            <button type="button" aria-pressed={k === i} onClick={() => setI(k)}>
              <b>{q.ad}</b>
              <span>{q.secim}</span>
            </button>
          </li>
        ))}
      </ul>
      <figure>
        <a href={demoYolu(s.yol)} target="_blank" rel="noopener" aria-label={`${s.ad} demosunu aç`}>
          <Image key={s.yol} src={`/img/sektor/${s.yol}.jpg`} alt={`${s.firma} demo sitesinin ana sayfası`} width={1280} height={800} sizes="(max-width: 960px) 100vw, 820px" />
        </a>
        <figcaption>
          <a className="dugme dugme-siyah" href={demoYolu(s.yol)} target="_blank" rel="noopener">{s.ad} demosunu açın</a>
          <a href={`/${s.yol}`}>Bu sektörde nasıl çalışır</a>
        </figcaption>
      </figure>
    </div>
  )
}
