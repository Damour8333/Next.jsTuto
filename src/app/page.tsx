import React from 'react'
import Link from 'next/link'

export default function HomePage() {
  return (
    <main>
      <h2>Bienvenue sur Champ Infini</h2>
      <p>Choisissez une catégorie :</p>
      <ul>
        <li><Link href="/poemes">Poèmes</Link></li>
        <li><Link href="/posts">Posts</Link></li>
        <li><Link href="/auteurs">Auteurs</Link></li>
      </ul>
    </main>
  )
}
