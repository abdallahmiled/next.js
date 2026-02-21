import Link from 'next/link'
import '../globals.css'

export default function About() {
  return (
    <main>
      <h1>À propos de moi</h1>
      <p>Voici mes compétences et mon parcours.</p>

      <Link href="/" className="home-btn">
        Retour à l'accueil
      </Link>
    </main>
  )
}
