import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchPortfolio } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function BlogPage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <Navbar settings={data.site_settings} />
      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <span className="inline-flex rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]">
          Writing
        </span>
        <h1 className="font-editorial mt-4 text-[52px] leading-[1.02] text-[#111110] md:text-[68px]">
          Engineering <span className="italic">notes</span>
        </h1>
        <p className="mt-4 max-w-2xl text-[16px] text-[#5f5e59]">
          Practical write-ups on Next.js, NestJS, Supabase PostgreSQL, applied AI, and calm product design.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {data.blog_posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="editorial-card flex flex-col justify-between overflow-hidden rounded-[24px]"
            >
              <div>
                {post.cover_image_url && (
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    className="aspect-[16/9] w-full border-b border-[#efede7] object-cover"
                  />
                )}
                <div className="p-7 pb-0">
                  <div className="mb-4 flex items-center justify-between text-[12px]">
                    <span className="rounded-full bg-[#f2f1ed] px-3 py-1 font-medium text-[#5f5e59]">
                      {post.category}
                    </span>
                    <span className="text-[#8e8c84]">{post.read_time_minutes} min read</span>
                  </div>
                  <h2 className="text-[20px] font-semibold leading-snug text-[#111110]">
                    {post.title}
                  </h2>
                  <p className="mt-2.5 text-[14px] leading-relaxed text-[#5f5e59]">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <p className="px-7 pb-7 pt-6 text-[12px] text-[#8e8c84]">{post.published_at}</p>
            </Link>
          ))}
        </div>
      </section>
      <Footer settings={data.site_settings} />
    </main>
  );
}
