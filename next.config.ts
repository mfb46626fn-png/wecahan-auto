import type { NextConfig } from 'next'

const TR = [{ type: 'host' as const, value: 'tr.auto.wecahan.com' }]
const GLOBAL = [{ type: 'host' as const, value: 'global.auto.wecahan.com' }]
const SITE = 'https://auto.wecahan.com'

// Eski sayfaların yeni karşılıkları. Hem tr. adresinde hem auto. üzerinde geçerli.
const eski: Array<[string, string]> = [
  ['/fiyatlandirma', '/#paketler'],
  ['/paketler', '/#paketler'],
  ['/ornek-senaryolar', '/#nasil-calisir'],
  ['/iletisim', '/#iletisim'],
  ['/contact', '/#iletisim'],
  ['/why-us', '/'],
  ['/klinikler', '/klinik'],
  ['/muhasebe-ofisleri', '/'],
  ['/privacy', '/gizlilik'],
  ['/terms', '/kullanim-sartlari'],
]

const nextConfig: NextConfig = {
  // Demolar public/demo altında duran bağımsız sayfalardır.
  async rewrites() {
    return [{ source: '/demo/:sektor', destination: '/demo/:sektor/index.html' }]
  },
  async redirects() {
    return [
      // global. geçici olarak kapalı: 302, ileride geri açılabilir.
      { source: '/:path*', has: GLOBAL, destination: SITE, statusCode: 302 },
      // tr. kalıcı olarak auto.'ya taşındı: 301.
      ...eski.map(([source, hedef]) => ({
        source,
        has: TR,
        destination: `${SITE}${hedef}`,
        statusCode: 301 as const,
      })),
      { source: '/:path*', has: TR, destination: `${SITE}/:path*`, statusCode: 301 },
      ...eski.map(([source, destination]) => ({ source, destination, statusCode: 301 as const })),
    ]
  },
}

export default nextConfig
