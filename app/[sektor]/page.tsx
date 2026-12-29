import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { BeklemeTahtasi } from '../../components/BeklemeTahtasi'
import { Iletisim, Paketler, Sorular } from '../../components/Bolumler'
import { HizmetSayfasi } from '../../components/HizmetSayfasi'
import { Nasil } from '../../components/Nasil'
import { HIZMETLER, hizmetBul } from '../../lib/hizmetler'
import { SEKTORLER, demoYolu, sektorBul } from '../../lib/sektorler'

type Props = { params: Promise<{ sektor: string }> }

export const dynamicParams = false
export const generateStaticParams = () => [...HIZMETLER, ...SEKTORLER].map((s) => ({ sektor: s.yol }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { sektor } = await params
  const h = hizmetBul(sektor)
  if (h) {
    return {
      title: h.title,
      description: h.aciklama,
      alternates: { canonical: `/${h.yol}` },
      openGraph: { title: h.title, description: h.aciklama, url: `/${h.yol}`, siteName: 'We CaHan Auto', locale: 'tr_TR', type: 'website', images: [{ url: '/opengraph-image.jpg', width: 1200, height: 630 }] },
    }
  }
  const s = sektorBul(sektor)
  if (!s) return {}
  const title = `${s.ad} üreticileri için teklif takibi ve katalog sitesi`
  return {
    title,
    description: s.aciklama,
    alternates: { canonical: `/${s.yol}` },
    openGraph: { title, description: s.aciklama, url: `/${s.yol}`, siteName: 'We CaHan Auto', locale: 'tr_TR', type: 'website', images: [{ url: `/img/sektor/${s.yol}.jpg`, width: 1280, height: 800 }] },
  }
}

export default async function SektorSayfasi({ params }: Props) {
  const { sektor } = await params
  const h = hizmetBul(sektor)
  if (h) return <HizmetSayfasi h={h} />
  const s = sektorBul(sektor)
  if (!s) notFound()
  return (
    <>
      <section className="giris kap">
        <h1>{s.baslik}</h1>
        <div className="giris-yan">
          <p>{s.giris}</p>
          <div className="dugmeler">
            <a className="dugme dugme-siyah" href={demoYolu(s.yol)} target="_blank" rel="noopener">Demoyu açın</a>
            <a className="dugme dugme-cizgi" href="#paketler">Paketlere bakın</a>
          </div>
        </div>
        <a className="sektor-gorsel" href={demoYolu(s.yol)} target="_blank" rel="noopener">
          <Image src={`/demo/${s.yol}/img/hero.jpg`} alt={`${s.firma} demosundaki örnek ürünler`} width={1920} height={1080} sizes="(max-width: 1328px) 100vw, 1232px" priority />
        </a>
        <dl className="sektor-satir">
          {s.satirlar.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <Nasil yol={s.yol} />
      <section className="kap gecikme">
        <h2>2 saat dolunca ne olduğunu deneyin</h2>
        <BeklemeTahtasi talepler={s.talepler} />
      </section>
      <Paketler />
      <Sorular />
      <Iletisim sektor={s.yol} />
    </>
  )
}
