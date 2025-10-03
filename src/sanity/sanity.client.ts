import { createClient } from '@sanity/client'

export const client = createClient({
  projectId: 'kejqh8ib',       // Ton projectId du Studio existant
  dataset: 'production',        // Ton dataset
  apiVersion: '2025-01-01',     // Version de l'API
  useCdn: true,                 // Lecture rapide (cache CDN)
})
