import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight, ArrowUpRight, Check, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DeviceShowcase from '@/components/DeviceShowcase';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';
import { fetchPortfolio, fetchProjectBySlug } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, project] = await Promise.all([fetchPortfolio(), fetchProjectBySlug(slug)]);

  if (!project) notFound();

  const cs = project.case_study || {};
  const phases: string[] = Array.isArray(cs.phases) ? cs.phases : [];
  const decisions: { title: string; chose: string; not: string; why: string; downside: string }[] =
    Array.isArray(cs.decisions) ? cs.decisions : [];
  const flow: string[] = Array.isArray(cs.flow) ? cs.flow : [];
  const results: string[] = Array.isArray(cs.results) ? cs.results : [];
  const gallery: { url: string; caption?: string }[] = Array.isArray(cs.gallery) ? cs.gallery : [];

  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <Navbar settings={data.site_settings} />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-2 text-[13px] text-[#78766e]">
          <Link href="/" className="hover:text-[#111110]">Home</Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-[#111110]">Projects</Link>
          <span>/</span>
          <span className="font-semibold text-[#111110]">{project.title}</span>
        </nav>

        {/* Hero Header Card (Role / Dates / Status strip + Live CTA) */}
        <header className="mt-5 rounded-[28px] border border-[#e7e5df] bg-white p-7 shadow-[0_18px_40px_-28px_rgba(17,17,16,0.14)] md:p-10">
          <h1 className="font-editorial text-[48px] leading-[1.02] text-[#111110] md:text-[62px]">
            {project.title}
          </h1>
          <p className="mt-2.5 max-w-2xl text-[17px] text-[#5f5e59]">
            {project.tagline || project.problem_headline}
          </p>

          <div className="mt-7 grid gap-5 border-y border-[#eceae3] py-5 sm:grid-cols-3">
            <div>
              <p className="text-[12px] text-[#8e8c84]">Role</p>
              <p className="mt-1 text-[14.5px] font-semibold text-[#111110]">{project.role}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#8e8c84]">Dates</p>
              <p className="mt-1 text-[14.5px] font-semibold text-[#111110]">{project.date_range}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#8e8c84]">Status</p>
              <p className="mt-1 inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#111110]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {project.status}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-6 py-3 text-[13.5px] font-medium text-white hover:bg-[#2a2a28]"
              >
                View live project
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e3dc] bg-white px-6 py-3 text-[13.5px] font-medium text-[#111110] hover:border-[#111110]"
              >
                <Github className="h-4 w-4" />
                Source code
              </a>
            )}
          </div>
        </header>

        {/* Full-Width Laptop + Mobile Device Showcase Banner */}
        <div className="mt-6">
          <DeviceShowcase
            title={project.title}
            coverImage={project.cover_image_url}
            desktopImage={cs.desktop_image}
            mobileImage={cs.mobile_image}
            mockupMode={cs.mockup_mode}
            compact={false}
          />
        </div>

        {/* 2-Column Case Study Body + Sticky Project Info Sidebar */}
        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left 8-Col Main Narrative */}
          <div className="space-y-6 lg:col-span-8">
            {/* In short */}
            <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
              <h2 className="font-editorial text-[32px] leading-none text-[#111110]">In short</h2>
              <p className="mt-4 text-[15.5px] leading-relaxed text-[#3b3a36]">
                {cs.in_short || project.problem_headline}
              </p>
            </section>

            {/* Project phases */}
            {phases.length > 0 && (
              <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <h2 className="font-editorial text-[32px] leading-none text-[#111110]">
                  Project phases
                </h2>
                <ul className="mt-5 space-y-3.5 text-[15px] leading-relaxed text-[#3b3a36]">
                  {phases.map((phase, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                      <span>{phase}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* System Architecture Diagram */}
            <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
              <h2 className="font-editorial text-[32px] leading-none text-[#111110]">
                System architecture
              </h2>
              <div className="mt-5">
                <ArchitectureDiagram data={cs.architecture} />
              </div>
            </section>

            {/* Key decisions and trade-offs */}
            {decisions.length > 0 && (
              <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <h2 className="font-editorial text-[32px] leading-none text-[#111110]">
                  Key decisions and trade-offs
                </h2>
                <div className="mt-6 space-y-6">
                  {decisions.map((d, i) => (
                    <div key={i} className="rounded-2xl border border-[#eceae3] bg-[#fafaf8] p-5">
                      <h3 className="text-[15.5px] font-semibold text-[#111110]">
                        {i + 1}. {d.title}
                      </h3>
                      <dl className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#4c4b46]">
                        <div><strong className="text-[#111110]">Chose:</strong> {d.chose}</div>
                        <div><strong className="text-[#111110]">Not:</strong> {d.not}</div>
                        <div><strong className="text-[#111110]">Why:</strong> {d.why}</div>
                        <div><strong className="text-[#111110]">Downside:</strong> {d.downside}</div>
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* User Flow Diagram */}
            {flow.length > 0 && (
              <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <h2 className="font-editorial text-[32px] leading-none text-[#111110]">User flow</h2>
                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  {flow.map((step, i) => (
                    <div key={step} className="flex items-center gap-2.5">
                      <div className="rounded-xl border border-[#e1dfd7] bg-[#fafaf8] px-4 py-2.5 text-[13px] font-medium text-[#111110]">
                        <span className="mr-1.5 text-[11px] font-bold text-[#8e8c84]">0{i + 1}</span>
                        {step}
                      </div>
                      {i < flow.length - 1 && (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9c9a92]" />
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Additional Screenshots Gallery */}
            {gallery.length > 0 && (
              <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <h2 className="font-editorial text-[32px] leading-none text-[#111110]">
                  Interface gallery
                </h2>
                <div className="mt-5 space-y-5">
                  {gallery.map((g, i) => (
                    <figure key={i} className="overflow-hidden rounded-2xl border border-[#eceae3] bg-[#fafaf8]">
                      <img src={g.url} alt={g.caption || `${project.title} screen ${i + 1}`} className="w-full object-cover" />
                      {g.caption && (
                        <figcaption className="border-t border-[#eceae3] bg-white px-4 py-3 text-[13px] text-[#5f5e59]">
                          {g.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {/* Highlights & Outcomes */}
            {(project.highlights?.length > 0 || results.length > 0) && (
              <section className="rounded-[26px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <h2 className="font-editorial text-[32px] leading-none text-[#111110]">
                  Highlights &amp; outcomes
                </h2>
                <ul className="mt-5 space-y-3 text-[15px] text-[#3b3a36]">
                  {[...(project.highlights || []), ...results].map((h, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f2f1ed] text-[#111110]">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Right 4-Col Sticky Project Info Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-[26px] border border-[#e7e5df] bg-white p-7">
                <h2 className="font-editorial text-[28px] leading-none text-[#111110]">
                  Project info
                </h2>
                <dl className="mt-5 divide-y divide-[#eceae3] text-[14px]">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#8e8c84]">Client</dt>
                    <dd className="text-right font-semibold text-[#111110]">
                      {project.client_name || 'Independent'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#8e8c84]">Industry</dt>
                    <dd className="text-right font-semibold text-[#111110]">
                      {project.industry || project.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-[#8e8c84]">Category</dt>
                    <dd className="text-right font-semibold text-[#111110]">
                      {project.project_type}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 border-t border-[#eceae3] pt-4">
                  <p className="text-[12px] text-[#8e8c84]">Tech Stack</p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {(project.tech_stack || []).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-[#e5e3dc] bg-[#fafaf8] px-3 py-1 text-[12px] font-medium text-[#111110]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {project.impact_summary && (
                <div className="rounded-[26px] bg-[#111110] p-6 text-white">
                  <p className="text-[11.5px] uppercase tracking-wider text-white/60">Outcome</p>
                  <p className="font-editorial mt-2 text-[28px] leading-snug">
                    {project.impact_summary}
                  </p>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>

      <Footer settings={data.site_settings} />
    </main>
  );
}
