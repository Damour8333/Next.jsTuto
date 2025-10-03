import { client } from './sanity.client'
import type { PortableTextBlock } from '@portabletext/types'

export interface Poeme {
  _id: string
  title: string
  slug: string
  mainImage?: { _ref: string }
  description?: PortableTextBlock[]
}

export async function getPoemes(): Promise<Poeme[]> {
  return client.fetch(`
    *[_type == "poeme"]{
      _id,
      title,
      slug,
      mainImage,
      description
    }
  `)
}
