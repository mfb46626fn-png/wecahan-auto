import type { MetadataRoute } from 'next'
import { HIZMETLER } from '../lib/hizmetler'
import { SEKTORLER } from '../lib/sektorler'
import { SITE_URL } from '../lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...[...HIZMETLER, ...SEKTORLER].map((s) => `/${s.yol}`), '/gizlilik', '/kullanim-sartlari'].map((y) => ({ url: `${SITE_URL}${y}` }))
}
