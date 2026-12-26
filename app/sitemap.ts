import type { MetadataRoute } from 'next'
import { SEKTORLER } from '../lib/sektorler'
import { SITE_URL } from '../lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...SEKTORLER.map((s) => `/${s.yol}`), '/gizlilik', '/kullanim-sartlari'].map((y) => ({ url: `${SITE_URL}${y}` }))
}
