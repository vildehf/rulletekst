import './Header.css'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="header">
      {/*Her gjør du filmklubbens navn klikkbart. 
      href="/" betyr at brukeren sendes til forsiden. */}
      <Link href="/">Filmklubben Rulletekst</Link>
      <nav>
        <Link href="/">Forside</Link>
        <Link href="/artikler">Artikler</Link>
        <Link href="/anmeldelser">Filmanmeldelser</Link>
        <Link href="/filmkvelder">Filmkvelder</Link>
      </nav>
    </header>
  )
}
