import { DEFAULT_PORTFOLIO } from './default-data';
import type { PortfolioPayload, ProjectItem, BlogPostItem } from './types';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || 'http://localhost:4000/api';

export async function fetchPortfolio(): Promise<PortfolioPayload> {
  try {
    const res = await fetch(`${API_BASE_URL}/portfolio`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (!res.ok) return DEFAULT_PORTFOLIO;
    const data = await res.json();
    if (!data || !data.site_settings) return DEFAULT_PORTFOLIO;
    return data as PortfolioPayload;
  } catch {
    return DEFAULT_PORTFOLIO;
  }
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/projects/${slug}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (res.ok) return (await res.json()) as ProjectItem;
  } catch {
    // Fallback below
  }
  return DEFAULT_PORTFOLIO.projects.find((p) => p.slug === slug) || null;
}

export async function fetchBlogBySlug(slug: string): Promise<BlogPostItem | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/blog/${slug}`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(2500),
    });
    if (res.ok) return (await res.json()) as BlogPostItem;
  } catch {
    // Fallback below
  }
  return DEFAULT_PORTFOLIO.blog_posts.find((p) => p.slug === slug) || null;
}
