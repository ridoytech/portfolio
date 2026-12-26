import Link from 'next/link';
import BlogCoverVisual, { getBlogAccent } from './BlogCoverVisual';
import type { BlogPostItem } from '@/lib/types';

export default function BlogCard({ post, headingLevel = 'h3' }: { post: BlogPostItem; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const accent = getBlogAccent(post.category, post.slug);

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="card-elevated group flex h-full flex-col justify-between overflow-hidden rounded-[24px] p-3.5 hover:-translate-y-1 sm:p-4"
    >
      <div>
        <div className="overflow-hidden rounded-[18px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]">
          <BlogCoverVisual
            slug={post.slug}
            title={post.title}
            category={post.category}
            coverImageUrl={post.cover_image_url}
            size="card"
          />
        </div>

        <div className="px-1.5 pt-4">
          <p className={`text-[10.5px] font-bold uppercase tracking-[0.1em] ${accent.text}`}>
            {post.category}
          </p>
          <Heading className="mt-2 text-[18.5px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#111110] transition-opacity group-hover:opacity-80">
            {post.title}
          </Heading>
          <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[#5f5e59]">
            {post.excerpt}
          </p>
        </div>
      </div>

      <p className="px-1.5 pb-1.5 pt-5 text-[12px] font-medium text-[#7c7a72]">
        {post.published_at} · {post.read_time_minutes} min read
      </p>
    </Link>
  );
}
