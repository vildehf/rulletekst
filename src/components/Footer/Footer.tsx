import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <h3>Filmklubben Rulletekst</h3>
      <p>Filmen er slutt. Samtalen begynner.</p>
      {/* Jeg bruker JavaScripts Date-objekt og getFullYear() for å hente gjeldende årstall dynamisk.*/}
      {/*På den måten slipper jeg å hardkode årstallet i Footer-komponenten */}
      <p>© {new Date().getFullYear()} Filmklubben Rulletekst</p>
    </footer>
  )
}
