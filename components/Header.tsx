import Image from 'next/image'

export function Header() {
  return (
    <header className="ust kap">
      <a href="/" className="logo" aria-label="We CaHan Auto ana sayfa">
        <Image src="/logos/new-logo.png" alt="" width={2702} height={423} sizes="200px" priority />
      </a>
      <nav aria-label="Ana menü">
        <a href="/#sektorler">Sektörler</a>
        <a href="/#demolar">Demolar</a>
        <a href="/#nasil-calisir">Nasıl çalışır</a>
        <a href="/#paketler">Paketler</a>
        <a href="/#sorular">Sorular</a>
      </nav>
      <a className="dugme dugme-siyah kucuk" href="/#iletisim">Bize yazın</a>
    </header>
  )
}
