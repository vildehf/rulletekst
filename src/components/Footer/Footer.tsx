import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <h3>Filmklubben Rulletekst</h3>
      <p>Filmen er slutt. Samtalen begynner.</p>
      <p>© {new Date().getFullYear()} Filmklubben Rulletekst</p>
    </footer>
  )
}
