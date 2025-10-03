import Link from 'next/link'

export default function Navbar() {
  return (
    <nav style={{ padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <Link href="/" style={{ marginRight: '1rem' }}>Accueil</Link>
      <Link href="/poemes" style={{ marginRight: '1rem' }}>Poèmes</Link>
      <Link href="/posts" style={{ marginRight: '1rem' }}>Posts</Link>
      <Link href="/auteurs" style={{ marginRight: '1rem' }}>Auteurs</Link>
    </nav>
  )
}
