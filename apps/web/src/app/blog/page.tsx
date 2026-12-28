import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import Reveal from '@/components/Reveal';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Engineering Notes & Blog by Irfan Hasan (Hridoy)',
  description:
    'Technical articles by Irfan Hasan (Hridoy) on Next.js, NestJS multi-tenancy, PostgreSQL, pgvector hybrid RAG, and editorial UI engineering.',
  alternates: { canonical: '/blog' },
};

export default async function BlogPage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <header className="hero-enter" style={{ animationDelay: '40ms' }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#dedbd2] bg-white px-3.5 py-1 text-[12px] font-medium text-[#4c4b46] shadow-[0_1px_3px_rgba(17,17,16,0.05)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2563eb]" aria-hidden="true" />
            From the blog
          </span>
          <h1 className="font-editorial mt-4 text-[52px] leading-[1.02] text-[#111110] md:text-[68px]">
            Engineering <span className="italic">notes</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] text-[#5f5e59]">
            Practical architecture write-ups on Next.js, NestJS, Supabase PostgreSQL, applied AI, and calm interface craft.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {data.blog_posts.map((post, idx) => (
            <Reveal key={post.id} delay={Math.min(idx * 75, 360)} variant="up">
              <BlogCard post={post} headingLevel="h2" />
            </Reveal>
          ))}
        </div>
      </section>
      <Footer settings={data.site_settings} />
    </main>
  );
}
