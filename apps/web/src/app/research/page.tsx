import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Applied AI Research',
  description:
    'Exploration areas in reliable AI agents, hybrid PostgreSQL + pgvector retrieval, safety guardrails, and human-centered software.',
  alternates: { canonical: '/research' },
};

export default async function ResearchPage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
        <header className="hero-enter" style={{ animationDelay: '40ms' }}>
          <span className="inline-flex rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]">
            Applied AI & research
          </span>
          <h1 className="font-editorial mt-4 text-[52px] leading-[1.02] text-[#111110] md:text-[68px]">
            Research <span className="italic">focus areas</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5f5e59]">
            Bridging practical software architecture with trustworthy retrieval, agent reliability, and calm human-centered software design.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {data.research_items.map((item, idx) => (
            <Reveal key={item.id} delay={Math.min(idx * 75, 320)} variant="up">
              <div className="editorial-card rounded-[26px] p-7">
                <h2 className="text-[19px] font-semibold leading-snug text-[#111110]">
                  {item.title}
                </h2>
                <p className="mt-3 text-[14px] leading-relaxed text-[#5f5e59]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer settings={data.site_settings} />
    </main>
  );
}
