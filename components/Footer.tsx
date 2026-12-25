import { MAIL, WHATSAPP } from '../lib/site'
import { CerezTercihi } from './Analytics'

export function Footer() {
  return (
    <footer className="alt kap">
      <p>
        <strong>We CaHan Auto</strong>, bir <a href="https://wecahan.com">We CaHan</a> markasıdır.
      </p>
      <ul>
        <li><a href={`mailto:${MAIL}`}>{MAIL}</a></li>
        <li><a href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
        <li><a href="/gizlilik">Gizlilik</a></li>
        <li><a href="/kullanim-sartlari">Kullanım şartları</a></li>
        <li><CerezTercihi /></li>
      </ul>
    </footer>
  )
}
