import { getPoemes, Poeme } from '@/sanity/queries'
import { urlFor } from '@/sanity/image'
import Image from 'next/image'
import { PortableText } from '@portabletext/react'

export default async function PoemesPage() {
  const poemes: Poeme[] = await getPoemes()

  return (
    <main>
      <h1>Poèmes</h1>
      <ul>
        {poemes.map((poeme) => (
          <li key={poeme._id}>
            <h2>{poeme.title}</h2>

            {poeme.mainImage && (
              <Image
                src={urlFor(poeme.mainImage).width(400).url()}
                alt={poeme.title}
                width={400}
                height={300}
              />
            )}

            {poeme.description && (
              <PortableText value={poeme.description} />
            )}
          </li>
        ))}
      </ul>
    </main>
  )
}
