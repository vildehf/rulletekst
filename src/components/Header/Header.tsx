import './Header.css'
import Link from 'next/link'

export default function Header() {
  return (
    <header className="header">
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
