import type { Hizmet } from '../lib/hizmetler'
import { demoYolu } from '../lib/sektorler'
import { BeklemeTahtasi } from './BeklemeTahtasi'
import { Iletisim, Paketler, Sorular } from './Bolumler'

export function HizmetSayfasi({ h }: { h: Hizmet }) {
  return (
    <>
      <section className="giris kap">
        <h1>{h.baslik}</h1>
        <div className="giris-yan">
          <p>{h.giris}</p>
          <div className="dugmeler">
            <a className="dugme dugme-siyah" href="#iletisim">Bize yazın</a>
            <a className="dugme dugme-cizgi" href="#paketler">Paketlere bakın</a>
          </div>
        </div>
        <BeklemeTahtasi talepler={h.talepler} dipnot="Kayıtlar örnektir." />
        <dl className="sektor-satir">
          {h.satirlar.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section className="calisma" id="nasil-calisir">
        <div className="kap">
          <h2>{h.adimBaslik}</h2>
          <ol className="adimlar">
            {h.adimlar.map(([b, m]) => (
              <li key={b}><h3>{b}</h3><p>{m}</p></li>
            ))}
          </ol>
          <p className="demo-not">
            {h.not && <>{h.not} </>}
            Bu sektörün ayrı demosu henüz yok. Panelin nasıl çalıştığını <a href={demoYolu('yapi-prefabrik')} target="_blank" rel="noopener">üretici demosunda</a> deneyebilirsiniz.
          </p>
        </div>
      </section>
      <Paketler />
      <Sorular />
      <Iletisim sektor={h.yol} />
    </>
  )
}
