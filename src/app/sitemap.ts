import { type MetadataRoute } from 'next'

import { getAllArticles } from '@/lib/articles'
import { casi } from '@/lib/casi'
import { landings } from '@/lib/landing'
import { SITE_URL } from '@/lib/site'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getAllArticles()
  return [
    { url: SITE_URL, priority: 1 },
    { url: `${SITE_URL}/contatti`, priority: 0.8 },
    { url: `${SITE_URL}/strumento-ai`, priority: 0.8 },
    ...casi.map((c) => ({
      url: `${SITE_URL}/casi-studio/${c.slug}`,
      lastModified: c.aggiornato,
      priority: 0.8,
    })),
    ...landings.map((l) => ({ url: `${SITE_URL}/${l.slug}`, priority: 0.8 })),
    { url: `${SITE_URL}/articles`, priority: 0.3 },
    ...articles.map((a) => ({
      url: `${SITE_URL}/articles/${a.slug}`,
      priority: 0.3,
    })),
    { url: `${SITE_URL}/privacy`, priority: 0.1 },
  ]
}
