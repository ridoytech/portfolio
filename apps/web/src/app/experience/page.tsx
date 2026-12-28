import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Reveal from '@/components/Reveal';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Experience & Skills — Irfan Hasan (Hridoy)',
  description:
    'Career experience, Junior Software Developer role at SETS Tech, education, and full-stack technical skills of Irfan Hasan (Hridoy).',
  alternates: { canonical: '/experience' },
};

export default async function ExperiencePage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <section className="mx-auto max-w-5xl px-5 py-16 md:px-8 md:py-20">
        <header className="hero-enter" style={{ animationDelay: '40ms' }}>
          <span className="inline-flex rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]">
            Career timeline
          </span>
          <h1 className="font-editorial mt-4 text-[52px] leading-[1.02] text-[#111110] md:text-[68px]">
            Experience <span className="italic">& education</span>
          </h1>
        </header>

        <div className="mt-12 space-y-6">
          {data.experiences.map((role, idx) => (
            <Reveal key={role.id} delay={Math.min(idx * 80, 320)} variant="up">
              <article className="editorial-card rounded-[26px] p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-[22px] font-semibold text-[#111110]">{role.job_title}</h2>
                    <p className="text-[14.5px] text-[#5f5e59]">
                      {role.company_name} · {role.location} · {role.work_mode}
                    </p>
                  </div>
                  <span className="rounded-full bg-[#f2f1ed] px-3.5 py-1 text-[12.5px] font-medium text-[#111110]">
                    {role.start_date} – {role.end_date}
                  </span>
                </div>
                <p className="mt-4 text-[14.5px] leading-relaxed text-[#5f5e59]">{role.summary}</p>
                {role.responsibilities?.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {role.responsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[14px] text-[#111110]">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                  {(role.scope_tags || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#e7e5df] bg-[#fafaf8] px-3 py-1 text-[12px] text-[#5f5e59]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <h2 className="font-editorial mt-16 text-[40px] text-[#111110]">Education</h2>
        </Reveal>
        <div className="mt-6 space-y-4">
          {data.education.map((edu, idx) => (
            <Reveal key={edu.id} delay={Math.min(idx * 75, 280)} variant="up">
              <div className="rounded-[24px] border border-[#e7e5df] bg-white p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[19px] font-semibold text-[#111110]">{edu.degree}</h3>
                  <span className="text-[13px] text-[#8e8c84]">{edu.dates}</span>
                </div>
                <p className="mt-1 text-[14px] text-[#5f5e59]">
                  {edu.institution} {edu.grade ? `· ${edu.grade}` : ''}
                </p>
                <p className="mt-3 text-[14px] text-[#5f5e59]">{edu.details}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
      <Footer settings={data.site_settings} />
    </main>
  );
}
