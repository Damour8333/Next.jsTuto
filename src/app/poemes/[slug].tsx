import { client } from '@/sanity/sanity.client'
import { urlFor } from '@/sanity/image'
import Image from 'next/image'

interface Poeme {
  _id: string
  title: string
  slug: string
  mainImage?: { _ref: string }
}

interface Props {
  params: { slug: string }
}

export default async function PoemeDetail({ params }: Props) {
  const poeme: Poeme = await client.fetch(
    `*[_type == "poeme" && slug.current == $slug][0]`,
    { slug: params.slug }
  )

  if (!poeme) return <p>Poème non trouvé</p>

  return (
    <main>
      <h1>{poeme.title}</h1>
      {poeme.mainImage && (
        <Image
          src={urlFor(poeme.mainImage).width(600).url()}
          alt={poeme.title}
          width={600}
          height={400}
        />
      )}
    </main>
  )
}
