import { type MetadataRoute } from 'next'

import { SITE_URL } from '@/lib/site'

// AI crawlers are allowed on purpose: being cited by ChatGPT & co. is part of the offer.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/grazie'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  }
}
