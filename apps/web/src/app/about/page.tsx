import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn more about Irfan Hasan — Full-Stack Software & Applied AI Engineer focused on calm UX, resilient APIs, and production software.',
  alternates: { canonical: '/about' },
};

export default async function AboutPage() {
  const data = await fetchPortfolio();
  const s = data.site_settings;

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={s} />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
        <span className="inline-flex rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]">
          About me
        </span>
        <div className="mt-6 grid gap-10 md:grid-cols-5 md:items-center">
          <div className="md:col-span-3">
            <h1 className="font-editorial text-[50px] leading-[1.02] text-[#111110] md:text-[64px]">
              Hi, I&apos;m <span className="italic">{s.owner_name}.</span>
            </h1>
            <p className="mt-5 text-[16px] leading-relaxed text-[#5f5e59]">{s.hero_subtitle}</p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5f5e59]">{s.footer_bio}</p>
          </div>
          <div className="overflow-hidden rounded-[28px] border border-[#e7e5df] bg-white p-4 md:col-span-2">
            <img
              src={s.portrait_url || '/images/irfan-portrait.png'}
              alt={s.owner_name}
              className="aspect-square w-full object-contain mix-blend-multiply"
            />
          </div>
        </div>

        <h2 className="font-editorial mt-20 text-[40px] text-[#111110]">Quick answers</h2>
        <div className="mt-6 space-y-4">
          {data.faqs.map((faq) => (
            <div key={faq.id} className="rounded-2xl border border-[#e7e5df] bg-white p-6">
              <h3 className="text-[16px] font-semibold text-[#111110]">{faq.question}</h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#5f5e59]">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer settings={s} />
    </main>
  );
}
