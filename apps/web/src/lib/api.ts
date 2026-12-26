import { cache } from 'react';
import { DEFAULT_PORTFOLIO } from './default-data';
import type { PortfolioPayload, ProjectItem, BlogPostItem } from './types';

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, '') || '';

const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '') || '';
const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

const REVALIDATE_SECONDS = 60;

async function supaSelect<T = any>(
  table: string,
  query = 'select=*&order=display_order.asc',
): Promise<T[] | null> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
      headers: {
        apikey: SUPABASE_ANON_KEY,
        Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      },
      next: { revalidate: REVALIDATE_SECONDS, tags: ['portfolio'] },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    return (await res.json()) as T[];
  } catch {
    return null;
  }
}

export const fetchPortfolio = cache(async (): Promise<PortfolioPayload> => {
  // 1. Prefer live NestJS API when configured
  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/portfolio`, {
        next: { revalidate: REVALIDATE_SECONDS, tags: ['portfolio'] },
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) {
        const data = await res.json();
        if (data && data.site_settings) return data as PortfolioPayload;
      }
    } catch {
      // Fall through to Supabase REST
    }
  }

  // 2. Direct Supabase PostgreSQL REST (ISR cached + instant tag revalidation from /admin!)
  if (SUPABASE_URL && SUPABASE_ANON_KEY) {
    try {
      const [
        settingsRows,
        hero_stats,
        projects,
        impact_metrics,
        experiences,
        education,
        services,
        approaches,
        skill_categories,
        testimonials,
        blog_posts,
        research_items,
        faqs,
      ] = await Promise.all([
        supaSelect('site_settings', 'select=*&id=eq.1'),
        supaSelect('hero_stats'),
        supaSelect('projects', 'select=*&status=neq.Archived&order=display_order.asc'),
        supaSelect('impact_metrics'),
        supaSelect('experiences'),
        supaSelect('education'),
        supaSelect('services'),
        supaSelect('approaches'),
        supaSelect('skill_categories'),
        supaSelect('testimonials'),
        supaSelect('blog_posts', 'select=*&is_published=eq.true&order=display_order.asc'),
        supaSelect('research_items'),
        supaSelect('faqs'),
      ]);

      if (settingsRows && settingsRows[0]) {
        return {
          mode: 'supabase',
          site_settings: settingsRows[0],
          hero_stats: hero_stats || DEFAULT_PORTFOLIO.hero_stats,
          projects: projects || DEFAULT_PORTFOLIO.projects,
          impact_metrics: impact_metrics || DEFAULT_PORTFOLIO.impact_metrics,
          experiences: experiences || DEFAULT_PORTFOLIO.experiences,
          education: education || DEFAULT_PORTFOLIO.education,
          services: services || DEFAULT_PORTFOLIO.services,
          approaches: approaches || DEFAULT_PORTFOLIO.approaches,
          skill_categories: skill_categories || DEFAULT_PORTFOLIO.skill_categories,
          testimonials: testimonials || DEFAULT_PORTFOLIO.testimonials,
          blog_posts: blog_posts || DEFAULT_PORTFOLIO.blog_posts,
          research_items: research_items || DEFAULT_PORTFOLIO.research_items,
          faqs: faqs || DEFAULT_PORTFOLIO.faqs,
        };
      }
    } catch {
      // Fall back to embedded seed
    }
  }

  return DEFAULT_PORTFOLIO;
});

export const fetchProjectBySlug = cache(async (slug: string): Promise<ProjectItem | null> => {
  // Reuse cached portfolio list first to avoid extra Supabase round-trips
  const portfolio = await fetchPortfolio();
  const cachedMatch = portfolio.projects.find((p) => p.slug === slug);
  if (cachedMatch) return cachedMatch;

  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/projects/${slug}`, {
        next: { revalidate: REVALIDATE_SECONDS, tags: ['portfolio'] },
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) return (await res.json()) as ProjectItem;
    } catch {
      // Fall through
    }
  }
  const rows = await supaSelect<ProjectItem>('projects', `select=*&slug=eq.${encodeURIComponent(slug)}`);
  if (rows && rows[0]) return rows[0];
  return DEFAULT_PORTFOLIO.projects.find((p) => p.slug === slug) || null;
});

export const fetchBlogBySlug = cache(async (slug: string): Promise<BlogPostItem | null> => {
  // Reuse cached portfolio list first to avoid extra Supabase round-trips
  const portfolio = await fetchPortfolio();
  const cachedMatch = portfolio.blog_posts.find((p) => p.slug === slug);
  if (cachedMatch) return cachedMatch;

  if (API_BASE_URL) {
    try {
      const res = await fetch(`${API_BASE_URL}/blog/${slug}`, {
        next: { revalidate: REVALIDATE_SECONDS, tags: ['portfolio'] },
        signal: AbortSignal.timeout(3000),
      });
      if (res.ok) return (await res.json()) as BlogPostItem;
    } catch {
      // Fall through
    }
  }
  const rows = await supaSelect<BlogPostItem>('blog_posts', `select=*&slug=eq.${encodeURIComponent(slug)}`);
  if (rows && rows[0]) return rows[0];
  return DEFAULT_PORTFOLIO.blog_posts.find((p) => p.slug === slug) || null;
});
