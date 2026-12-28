import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About Irfan Hasan (Hridoy)',
  description:
    'About Irfan Hasan (Hridoy) — Junior Software Developer at SETS Tech, Dhaka, Bangladesh. Background, tech stack, GitHub (@ridoytech), and frequently asked questions.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const data = await fetchPortfolio();
  const s = data.site_settings;

  const faqJsonLd =
    data.faqs.length > 0
      ? {
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: data.faqs.map((faq) => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <main className="min-h-screen bg-[#ffffff]">
      {faqJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
      )}
      <Navbar settings={s} />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
        <span
          className="hero-enter inline-flex rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]"
          style={{ animationDelay: '40ms' }}
        >
          About me
        </span>
        <div className="mt-6 grid gap-10 md:grid-cols-5 md:items-center">
          <div className="hero-enter md:col-span-3" style={{ animationDelay: '100ms' }}>
            <h1 className="font-editorial text-[50px] leading-[1.02] text-[#111110] md:text-[64px]">
              Hi, I&apos;m <span className="italic">{s.owner_name}.</span>
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#5f5e59]">
              I&apos;m <strong>Irfan Hasan (Hridoy)</strong>, a Junior Software Developer at{' '}
              <a
                href="https://setstech.co.uk/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#111110] underline underline-offset-4 hover:opacity-75"
              >
                SETS Tech
              </a>{' '}
              based in Dhaka, Bangladesh. I contribute to commercial web platforms using Next.js, React, TypeScript, NestJS, PostgreSQL, and Supabase.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5f5e59]">{s.hero_subtitle}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5f5e59]">{s.footer_bio}</p>
          </div>
          <div
            className="hero-enter-scale overflow-hidden rounded-[28px] border border-[#e7e5df] bg-white p-4 md:col-span-2"
            style={{ animationDelay: '180ms' }}
          >
            <img
              src={s.portrait_url || '/images/irfan-portrait.png'}
              alt={`${s.owner_name} (Hridoy) — Junior Software Developer`}
              className="aspect-square w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        <Reveal delay={80}>
          <h2 className="font-editorial mt-20 text-[40px] text-[#111110]">Quick answers</h2>
        </Reveal>
        <div className="mt-6 space-y-4">
          {data.faqs.map((faq, idx) => (
            <Reveal key={faq.id} delay={Math.min(idx * 65, 320)} variant="up">
              <div className="card-elevated rounded-2xl p-6">
                <h3 className="text-[16px] font-semibold text-[#111110]">{faq.question}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-[#5f5e59]">{faq.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer settings={s} />
    </main>
  );
}
