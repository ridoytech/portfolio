import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BlogCard from '@/components/BlogCard';
import BlogCoverVisual, { getBlogAccent } from '@/components/BlogCoverVisual';
import ReadingProgress from '@/components/ReadingProgress';
import CodeBlock from '@/components/CodeBlock';
import ArticleToc from '@/components/ArticleToc';
import Reveal from '@/components/Reveal';
import { fetchPortfolio, fetchBlogBySlug } from '@/lib/api';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await fetchBlogBySlug(slug);
  if (!post) return { title: 'Post not found' };
  const canonical = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://irfanhasan.xyz${canonical}`,
      type: 'article',
      publishedTime: post.published_at || undefined,
      authors: ['Irfan Hasan'],
      images: post.cover_image_url ? [post.cover_image_url] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
    },
  };
}

type Block =
  | { type: 'h2'; text: string; id: string }
  | { type: 'h3'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'p'; text: string };

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function parseMarkdown(raw: string): Block[] {
  const blocks: Block[] = [];
  const lines = (raw || '').replace(/\r\n/g, '\n').split('\n');
  let i = 0;

  while (i < lines.length) {
    const line = lines[i].trimEnd();

    if (!line.trim()) {
      i++;
      continue;
    }

    // Fenced code block
    if (line.trim().startsWith('```')) {
      const lang = line.trim().slice(3).trim() || 'code';
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      blocks.push({ type: 'code', lang, code: codeLines.join('\n') });
      i++;
      continue;
    }

    // Headings
    if (line.startsWith('## ')) {
      const text = line.slice(3).trim();
      blocks.push({ type: 'h2', text, id: slugify(text) });
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      blocks.push({ type: 'h3', text: line.slice(4).trim() });
      i++;
      continue;
    }

    // Unordered list
    if (line.trim().startsWith('- ')) {
      const items: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('- ')) {
        items.push(lines[i].trim().slice(2).trim());
        i++;
      }
      blocks.push({ type: 'ul', items });
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(line.trim())) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push({ type: 'ol', items });
      continue;
    }

    // Paragraph (join consecutive plain lines)
    const pLines: string[] = [];
    while (
      i < lines.length &&
      lines[i].trim() !== '' &&
      !lines[i].startsWith('## ') &&
      !lines[i].startsWith('### ') &&
      !lines[i].trim().startsWith('```') &&
      !lines[i].trim().startsWith('- ') &&
      !/^\d+\.\s+/.test(lines[i].trim())
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    blocks.push({ type: 'p', text: pLines.join(' ') });
  }

  return blocks;
}

function renderInline(text: string): React.ReactNode {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-[#111110]">
          {renderInline(tok.slice(2, -2))}
        </strong>
      );
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return (
        <code
          key={i}
          className="rounded-md border border-[#e7e5df] bg-[#f5f4f0] px-1.5 py-0.5 font-mono text-[13px] text-[#111110]"
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{tok}</span>;
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, post] = await Promise.all([fetchPortfolio(), fetchBlogBySlug(slug)]);

  if (!post) notFound();

  const accent = getBlogAccent(post.category, post.slug);
  const blocks = parseMarkdown(post.content || '');
  const toc = blocks
    .filter((b): b is Extract<Block, { type: 'h2' }> => b.type === 'h2')
    .map((h) => ({ id: h.id, label: h.text }));
  const keepReading = (data.blog_posts || []).filter((p) => p.slug !== post.slug).slice(0, 3);

  const tags =
    post.slug === 'nestjs-supabase-clean-architecture'
      ? ['NestJS', 'PostgreSQL', 'Security']
      : post.slug === 'postgres-pgvector-hybrid-rag'
        ? ['PostgreSQL', 'pgvector', 'Applied AI']
        : ['Design Craft', 'Next.js', 'Accessibility'];

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.published_at || undefined,
        author: {
          '@type': 'Person',
          name: data.site_settings.owner_name,
          url: 'https://irfanhasan.xyz',
        },
        publisher: {
          '@type': 'Person',
          name: data.site_settings.owner_name,
          url: 'https://irfanhasan.xyz',
        },
        mainEntityOfPage: `https://irfanhasan.xyz/blog/${post.slug}`,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://irfanhasan.xyz' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://irfanhasan.xyz/blog' },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: `https://irfanhasan.xyz/blog/${post.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <ReadingProgress color={accent.hex} />
      <Navbar settings={data.site_settings} />

      <article className="mx-auto max-w-5xl px-5 py-10 md:px-8 md:py-14">
        {/* Back + Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#7c7a72]">
            <Link href="/" className="transition-colors hover:text-[#111110]">Home</Link>
            <span>/</span>
            <Link href="/blog" className="transition-colors hover:text-[#111110]">Blog</Link>
            <span>/</span>
            <span className="max-w-[260px] truncate font-semibold text-[#111110] sm:max-w-none">
              {post.title}
            </span>
          </nav>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5f5e59] transition-colors hover:text-[#111110]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All notes
          </Link>
        </div>

        {/* Tag Pills */}
        <div className="mt-6 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className={`rounded-full border px-3 py-0.5 text-[11.5px] font-semibold ${accent.pill}`}
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title & Meta */}
        <h1
          className="hero-enter font-editorial mt-5 max-w-4xl text-[44px] leading-[1.03] tracking-[-0.015em] text-[#111110] md:text-[64px]"
          style={{ animationDelay: '60ms' }}
        >
          {post.title}
        </h1>
        <p
          className="hero-enter mt-4 max-w-2xl text-[17.5px] leading-relaxed text-[#5f5e59]"
          style={{ animationDelay: '120ms' }}
        >
          {post.excerpt}
        </p>

        {/* Refined Author Meta Strip */}
        <div className="hero-enter mt-6 flex flex-wrap items-center gap-3.5" style={{ animationDelay: '160ms' }}>
          <div className="h-9 w-9 overflow-hidden rounded-full border border-[#e3e0d8] bg-[#fafaf8]">
            <img
              src={data.site_settings.portrait_url || '/images/irfan-portrait.png'}
              alt={data.site_settings.owner_name}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="text-[13px] leading-snug">
            <p className="font-semibold text-[#111110]">{data.site_settings.owner_name}</p>
            <p className="text-[#7c7a72]">
              {post.published_at} · {post.read_time_minutes} min read
            </p>
          </div>
        </div>

        {/* Full-Width Split Cover Visual */}
        <div className="hero-enter-scale mt-9" style={{ animationDelay: '210ms' }}>
          <BlogCoverVisual
            slug={post.slug}
            title={post.title}
            category={post.category}
            coverImageUrl={post.cover_image_url}
            size="hero"
          />
        </div>

        {/* 2-Column Article Body + Sticky Sidebar */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Left 8-Col Main Narrative */}
          <div className="lg:col-span-8">
            {/* In short card with subtle left accent */}
            <Reveal variant="up" delay={60}>
              <div
                className="card-elevated relative overflow-hidden rounded-[22px] p-6 md:p-7"
                style={{ borderLeft: `4px solid ${accent.hex}` }}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                  <h2 className="font-editorial text-[28px] leading-none text-[#111110]">
                    In short
                  </h2>
                </div>
                <p className="mt-3.5 text-[15px] leading-[1.72] text-[#3b3a36]">{post.excerpt}</p>
                <p className="mt-4 border-t border-[#f0eee8] pt-3.5 text-[12.5px] text-[#7c7a72]">
                  Related work:{' '}
                  <Link
                    href="/projects"
                    className={`inline-flex items-center gap-1 font-semibold underline underline-offset-4 ${accent.text}`}
                  >
                    Browse commercial case studies
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </p>
              </div>
            </Reveal>

            {/* Structured Markdown Content */}
            <div className="mt-10 space-y-5 text-[15.5px] leading-[1.78] text-[#2c2b28]">
              {blocks.map((block, idx) => {
                if (block.type === 'h2') {
                  return (
                    <h2
                      key={idx}
                      id={block.id}
                      className="font-editorial scroll-mt-24 pt-7 text-[34px] leading-[1.08] tracking-[-0.01em] text-[#111110] md:text-[38px]"
                    >
                      {block.text}
                    </h2>
                  );
                }
                if (block.type === 'h3') {
                  return (
                    <h3 key={idx} className="pt-3 text-[19px] font-semibold text-[#111110]">
                      {block.text}
                    </h3>
                  );
                }
                if (block.type === 'code') {
                  return <CodeBlock key={idx} lang={block.lang} code={block.code} />;
                }
                if (block.type === 'ul') {
                  return (
                    <ul key={idx} className="space-y-3 pl-1">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            className={`mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`}
                          />
                          <span>{renderInline(item)}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (block.type === 'ol') {
                  return (
                    <ol key={idx} className="space-y-3.5 pl-1">
                      {block.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span
                            className={`mt-0.5 flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full border text-[11px] font-bold ${accent.pill}`}
                          >
                            {j + 1}
                          </span>
                          <span>{renderInline(item)}</span>
                        </li>
                      ))}
                    </ol>
                  );
                }
                return <p key={idx}>{renderInline(block.text)}</p>;
              })}
            </div>

            {/* Author Signature Footer Card */}
            <div className="card-elevated mt-14 flex flex-col gap-5 rounded-[24px] p-6 sm:flex-row sm:items-center sm:justify-between md:p-7">
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-[#e3e0d8] bg-[#fafaf8]">
                  <img
                    src={data.site_settings.portrait_url || '/images/irfan-portrait.png'}
                    alt={data.site_settings.owner_name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7c7a72]">
                    Written by
                  </p>
                  <p className="mt-0.5 text-[16px] font-semibold text-[#111110]">
                    {data.site_settings.owner_name}
                  </p>
                  <p className="mt-0.5 max-w-md text-[13px] text-[#5f5e59]">
                    {data.site_settings.role_headline} — Next.js, NestJS, Supabase PostgreSQL &amp; Applied AI.
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2">
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 rounded-full border border-[#dcd9d0] bg-white px-4 py-2 text-[12.5px] font-semibold text-[#111110] transition-colors hover:border-[#111110]"
                >
                  Projects
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 rounded-full bg-[#111110] px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2a2a28]"
                >
                  Say hello
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right 4-Col Sticky TOC + Hiring CTA */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <ArticleToc title="In this article" items={toc} accentColor={accent.hex} />

              <div className="rounded-[24px] border border-[#184040] bg-gradient-to-br from-[#0d2424] to-[#081718] p-6 text-white shadow-[0_20px_42px_-20px_rgba(8,23,24,0.48)]">
                <p className="text-[15px] font-semibold">Hiring?</p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#bed3d2]">
                  {data.site_settings.role_headline}. Open to full-stack, applied AI, and product engineering roles worldwide.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0d9488] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0f766e]"
                >
                  Get in touch
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </article>

      {/* Keep Reading Strip */}
      {keepReading.length > 0 && (
        <section className="border-t border-[#eceae3] bg-[#ffffff] py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-editorial text-[36px] leading-none text-[#111110] md:text-[42px]">
                Keep reading
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 border-b border-[#111110] pb-1 text-[13px] font-semibold text-[#111110] transition-opacity hover:opacity-70"
              >
                All posts
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {keepReading.map((item) => (
                <BlogCard key={item.id} post={item} headingLevel="h3" />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer settings={data.site_settings} />
    </main>
  );
}
