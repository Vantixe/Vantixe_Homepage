import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { DOMAINS } from '@/lib/domains'

export default async function robots(): Promise<MetadataRoute.Robots> {
  const headersList = await headers()
  const host = headersList.get('host') || ''
  const isAi = host.includes('vantixe.ai')

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Do not add '/_next/' here: it holds the scripts, styles and optimised
      // images that Google needs to render the pages.
      disallow: ['/api/'],
    },
    sitemap: isAi
      ? `${DOMAINS.technology}/sitemap.xml`
      : `${DOMAINS.consulting}/sitemap.xml`,
  }
}
