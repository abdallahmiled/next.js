import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="footer">
      <p>&copy; 2026 Mon Portfolio. Tous droits réservés.</p>

      <Link href="/" className="home-btn">
        Retour à l'accueil
      </Link>
    </footer>
  )
}
