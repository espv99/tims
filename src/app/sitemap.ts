import type { MetadataRoute } from 'next'
import { siteUrl } from './metadata'

const publicRoutes = [
  '/',
  '/timeline',
  '/club',
  '/consejo-estudiantil',
  '/personal-docente',
  '/events',
  '/news',
  '/teachers',
  '/board'
]

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map((route) => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    changeFrequency: route === '/timeline' ? 'daily' : route === '/events' || route === '/news' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/teachers' || route === '/board' ? 0.8 : 0.7,
  }))
}
