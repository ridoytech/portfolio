import type { MetadataRoute } from 'next';
import { fetchPortfolio } from '@/lib/api';

const BASE_URL = 'https://irfanhasan.xyz';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'weekly', priority: 1 },
    { url: `${BASE_URL}/projects`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/experience`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/research`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
  ];

  try {
    const data = await fetchPortfolio();

    const projectRoutes: MetadataRoute.Sitemap = (data.projects || [])
      .filter((p) => p.slug)
      .map((p) => ({
        url: `${BASE_URL}/projects/${p.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: p.is_open_source ? 0.75 : 0.85,
      }));

    const blogRoutes: MetadataRoute.Sitemap = (data.blog_posts || [])
      .filter((b) => b.slug)
      .map((b) => ({
        url: `${BASE_URL}/blog/${b.slug}`,
        lastModified: b.published_at ? new Date(b.published_at) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.8,
      }));

    return [...staticRoutes, ...projectRoutes, ...blogRoutes];
  } catch {
    return staticRoutes;
  }
}
