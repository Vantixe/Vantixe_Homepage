import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { servicePages } from '@/lib/services'
import { DOMAINS } from '@/lib/domains'

// lastModified is left out on purpose. Stamping every page with the request time
// claims a change that did not happen, and Google ignores dates it cannot trust.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const headersList = await headers()
  const host = headersList.get('host') || ''
  const isAi = host.includes('vantixe.ai')

  if (isAi) {
    // Technology pages only (vantixe.ai)
    return [
      { url: DOMAINS.technology, changeFrequency: 'weekly', priority: 1 },
      { url: `${DOMAINS.technology}/tprm`, changeFrequency: 'weekly', priority: 0.9 },
      { url: `${DOMAINS.technology}/sourcing-agent`, changeFrequency: 'weekly', priority: 0.9 },
      { url: `${DOMAINS.technology}/category-strategy`, changeFrequency: 'weekly', priority: 0.9 },
      { url: `${DOMAINS.technology}/security`, changeFrequency: 'monthly', priority: 0.8 },
    ]
  }

  // Consulting pages only (vantixe.com)
  const serviceRoutes = servicePages.map((s) => ({
    url: `${DOMAINS.consulting}/services/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    { url: DOMAINS.consulting, changeFrequency: 'monthly', priority: 1 },
    { url: `${DOMAINS.consulting}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${DOMAINS.consulting}/services`, changeFrequency: 'monthly', priority: 0.8 },
    ...serviceRoutes,
    { url: `${DOMAINS.consulting}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${DOMAINS.consulting}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
