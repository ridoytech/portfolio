import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchPortfolio, fetchBlogBySlug } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, post] = await Promise.all([fetchPortfolio(), fetchBlogBySlug(slug)]);

  if (!post) notFound();

  const paragraphs = (post.content || '').split('\n\n');

  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <Navbar settings={data.site_settings} />
      <article className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#5f5e59] hover:text-[#111110]"
        >
          <ArrowLeft className="h-4 w-4" />
          All posts
        </Link>

        <div className="mt-8 flex items-center gap-3 text-[12.5px]">
          <span className="rounded-full bg-[#f2f1ed] px-3 py-1 font-medium text-[#5f5e59]">
            {post.category}
          </span>
          <span className="text-[#8e8c84]">{post.published_at}</span>
          <span className="text-[#8e8c84]">· {post.read_time_minutes} min read</span>
        </div>

        <h1 className="font-editorial mt-5 text-[44px] leading-[1.06] text-[#111110] md:text-[58px]">
          {post.title}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-[#5f5e59]">{post.excerpt}</p>

        {post.cover_image_url && (
          <div className="mt-8 overflow-hidden rounded-[24px] border border-[#e7e5df] bg-white">
            <img
              src={post.cover_image_url}
              alt={post.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 space-y-5 border-t border-[#e7e5df] pt-8 text-[16px] leading-relaxed text-[#2d2c29]">
          {paragraphs.map((block, idx) => {
            if (block.startsWith('## ')) {
              return (
                <h2 key={idx} className="font-editorial pt-4 text-[32px] text-[#111110]">
                  {block.replace('## ', '')}
                </h2>
              );
            }
            if (block.startsWith('### ')) {
              return (
                <h3 key={idx} className="pt-2 text-[20px] font-semibold text-[#111110]">
                  {block.replace('### ', '')}
                </h3>
              );
            }
            return (
              <p key={idx} className="whitespace-pre-line">
                {block}
              </p>
            );
          })}
        </div>
      </article>
      <Footer settings={data.site_settings} />
    </main>
  );
}
