import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DeviceShowcase from '@/components/DeviceShowcase';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';
import BeforeAfterDiagram, { type BeforeAfterData } from '@/components/BeforeAfterDiagram';
import { fetchPortfolio, fetchProjectBySlug } from '@/lib/api';

export const dynamic = 'force-dynamic';

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-editorial text-[32px] leading-[1.06] text-[#111110]">
      {children}
    </h2>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[14.5px] font-semibold tracking-tight text-[#111110]">
      {children}
    </h3>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, project] = await Promise.all([fetchPortfolio(), fetchProjectBySlug(slug)]);

  if (!project) notFound();

  const cs = project.case_study || {};
  const allProjects = data.projects || [];
  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0
      ? allProjects[currentIdx - 1]
      : currentIdx === 0 && allProjects.length > 1
        ? allProjects[allProjects.length - 1]
        : null;
  const nextProject =
    currentIdx >= 0 && allProjects.length > 1
      ? allProjects[(currentIdx + 1) % allProjects.length]
      : null;

  const phases: string[] = Array.isArray(cs.phases) ? cs.phases : [];
  const problemParagraphs: string[] = Array.isArray(cs.problem_paragraphs)
    ? cs.problem_paragraphs
    : cs.problem
      ? [cs.problem]
      : [];
  const beforeAfter: BeforeAfterData | null =
    cs.before_after && Array.isArray(cs.before_after.columns) ? cs.before_after : null;
  const problemClosing: string = typeof cs.problem_closing === 'string' ? cs.problem_closing : '';

  const whatIBuiltParagraphs: string[] = Array.isArray(cs.what_i_built_paragraphs)
    ? cs.what_i_built_paragraphs
    : cs.what_i_built
      ? [cs.what_i_built]
      : [];

  const myRole: string = typeof cs.my_role === 'string' ? cs.my_role : '';
  const resultMetrics: { value: string; label: string }[] = Array.isArray(cs.result_metrics)
    ? cs.result_metrics
    : [];
  const resultsSummary: string = typeof cs.results_summary === 'string' ? cs.results_summary : '';
  const resultsList: string[] = Array.isArray(cs.results) ? cs.results : [];

  const keyFeatures: string[] = Array.isArray(cs.key_features)
    ? cs.key_features
    : Array.isArray(project.highlights)
      ? project.highlights
      : [];
  const flow: string[] = Array.isArray(cs.flow) ? cs.flow : [];
  const flowCaption: string = typeof cs.flow_caption === 'string' ? cs.flow_caption : '';

  const approach: string = typeof cs.approach === 'string' ? cs.approach : '';
  const technicalWork: string[] = Array.isArray(cs.technical_work) ? cs.technical_work : [];
  const architectureIntro: string =
    typeof cs.architecture_intro === 'string' ? cs.architecture_intro : '';
  const architectureBullets: string[] = Array.isArray(cs.architecture_bullets)
    ? cs.architecture_bullets
    : [];
  const engineeringHighlights: string[] = Array.isArray(cs.engineering_highlights)
    ? cs.engineering_highlights
    : [];
  const decisions: { title: string; chose: string; not: string; why: string; downside: string }[] =
    Array.isArray(cs.decisions) ? cs.decisions : [];

  const timeline: { title: string; description: string }[] = Array.isArray(cs.timeline)
    ? cs.timeline
    : [];

  const gallery: { url: string; caption?: string }[] = Array.isArray(cs.gallery) ? cs.gallery : [];
  const liveScreens: { url: string; caption?: string; kind?: 'desktop' | 'mobile' }[] =
    Array.isArray(cs.live_product)
      ? cs.live_product
      : gallery.length > 0
        ? [
            ...(cs.desktop_image ? [{ url: cs.desktop_image, caption: 'Desktop hero', kind: 'desktop' as const }] : []),
            ...gallery.map((g) => ({ url: g.url, caption: g.caption, kind: 'desktop' as const })),
            ...(cs.mobile_image ? [{ url: cs.mobile_image, caption: 'Mobile experience', kind: 'mobile' as const }] : []),
          ]
        : [];
  const desktopLiveScreens = liveScreens.filter((s) => s.kind !== 'mobile');
  const mobileLiveScreens = liveScreens.filter((s) => s.kind === 'mobile');
  const liveProductCaption: string =
    typeof cs.live_product_caption === 'string'
      ? cs.live_product_caption
      : `Screenshots of ${project.title} on desktop and mobile.`;

  const hasHowItsBuilt =
    Boolean(approach) ||
    technicalWork.length > 0 ||
    Boolean(cs.architecture) ||
    decisions.length > 0 ||
    engineeringHighlights.length > 0;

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

        {/* Hero Header Card */}
        <header className="mt-5 rounded-[28px] border border-[#e7e5df] bg-white p-7 shadow-[0_18px_40px_-28px_rgba(17,17,16,0.14)] md:p-10">
          <h1 className="font-editorial text-[48px] leading-[1.02] text-[#111110] md:text-[62px]">
            {project.title}
          </h1>
          <p className="mt-2.5 max-w-2xl text-[16.5px] text-[#5f5e59]">
            {project.tagline || project.problem_headline}
          </p>

          <div className="mt-7 grid gap-5 border-y border-[#eceae3] py-5 sm:grid-cols-3">
            <div className="sm:pr-4">
              <p className="text-[12px] text-[#8e8c84]">Role</p>
              <p className="mt-1 text-[14px] font-semibold leading-snug text-[#111110]">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-[12px] text-[#8e8c84]">Live since</p>
              <p className="mt-1 text-[14px] font-semibold text-[#111110]">{project.date_range}</p>
            </div>
            <div>
              <p className="text-[12px] text-[#8e8c84]">Status</p>
              <p className="mt-1 inline-flex items-center gap-2 text-[14px] font-semibold text-[#111110]">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {project.status}
              </p>
            </div>
          </div>

          {(project.live_url || project.github_url) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-6 py-3 text-[13.5px] font-medium text-white transition-colors hover:bg-[#2a2a28]"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e5e3dc] bg-white px-6 py-3 text-[13.5px] font-medium text-[#111110] transition-colors hover:border-[#111110]"
                >
                  <Github className="h-4 w-4" />
                  Source code
                </a>
              )}
            </div>
          )}
        </header>

        {/* Full-Width Device Showcase Banner */}
        <div className="mt-6">
          <DeviceShowcase
            title={project.title}
            coverImage={project.cover_image_url}
            desktopImage={cs.desktop_image}
            mobileImage={cs.mobile_image}
            mockupMode={cs.mockup_mode}
            size="hero"
          />
        </div>

        {/* 2-Column Case Study Body + Sticky Project Info Sidebar */}
        <div className="mt-8 grid gap-7 lg:grid-cols-12">
          {/* Left 8-Col Main Narrative */}
          <div className="space-y-5 lg:col-span-8">
            {/* 1. In short */}
            <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
              <SectionTitle>In short</SectionTitle>
              <p className="mt-3.5 text-[15px] leading-[1.7] text-[#3b3a36]">
                {cs.in_short || project.problem_headline}
              </p>
            </section>

            {/* 2. Project phases */}
            {phases.length > 0 && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>Project phases</SectionTitle>
                <ul className="mt-4 space-y-3 text-[14.5px] leading-[1.65] text-[#3b3a36]">
                  {phases.map((phase, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                      <span>{phase}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 3. The problem + Before/After diagram */}
            {(problemParagraphs.length > 0 || beforeAfter) && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>The problem</SectionTitle>
                <div className="mt-3.5 space-y-3 text-[15px] leading-[1.7] text-[#3b3a36]">
                  {problemParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {beforeAfter && <BeforeAfterDiagram data={beforeAfter} />}
                {problemClosing && (
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#3b3a36]">{problemClosing}</p>
                )}
              </section>
            )}

            {/* 4. What I built */}
            {whatIBuiltParagraphs.length > 0 && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>What I built</SectionTitle>
                <div className="mt-3.5 space-y-3 text-[15px] leading-[1.7] text-[#3b3a36]">
                  {whatIBuiltParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {/* 5. My role */}
            {myRole && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>My role</SectionTitle>
                <p className="mt-3.5 text-[15px] leading-[1.7] text-[#3b3a36]">{myRole}</p>
              </section>
            )}

            {/* 6. Results (metric highlight tiles + summary) */}
            {(resultMetrics.length > 0 || resultsSummary || resultsList.length > 0) && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>Results</SectionTitle>
                {resultMetrics.length > 0 && (
                  <div
                    className={`mt-5 grid gap-3 ${
                      resultMetrics.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                    }`}
                  >
                    {resultMetrics.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-[#eceae3] bg-[#fafaf8] px-5 py-4"
                      >
                        <p className="font-editorial text-[34px] leading-none text-[#111110]">
                          {m.value}
                        </p>
                        <p className="mt-2 text-[12.5px] leading-snug text-[#5f5e59]">
                          {m.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                {resultsSummary && (
                  <p className="mt-4 text-[15px] leading-[1.7] text-[#3b3a36]">{resultsSummary}</p>
                )}
                {!resultsSummary && resultsList.length > 0 && (
                  <ul className="mt-4 space-y-2.5 text-[14.5px] text-[#3b3a36]">
                    {resultsList.map((r, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* 7. Key features (+ optional workflow flow diagram) */}
            {(keyFeatures.length > 0 || flow.length > 0) && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>Key features</SectionTitle>
                {flow.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-[#eceae3] bg-[#fafaf8] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {flow.map((step, i) => (
                        <div key={step + i} className="flex items-center gap-2">
                          <div className="rounded-xl border border-[#e1dfd7] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#111110]">
                            <span className="mr-1.5 text-[10.5px] font-semibold text-[#8e8c84]">
                              0{i + 1}
                            </span>
                            {step}
                          </div>
                          {i < flow.length - 1 && (
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#9c9a92]" />
                          )}
                        </div>
                      ))}
                    </div>
                    {flowCaption && (
                      <p className="mt-3 text-[12px] text-[#7c7a72]">{flowCaption}</p>
                    )}
                  </div>
                )}
                {keyFeatures.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-[14.5px] leading-[1.6] text-[#3b3a36]">
                    {keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* 8. How it's built (Approach, Technical work, Architecture, Decisions, Highlights, Stack) */}
            {hasHowItsBuilt && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>How it&apos;s built</SectionTitle>

                <div className="mt-6 space-y-7">
                  {approach && (
                    <div>
                      <SubHeading>Approach</SubHeading>
                      <p className="mt-2 text-[14.5px] leading-[1.7] text-[#3b3a36]">{approach}</p>
                    </div>
                  )}

                  {technicalWork.length > 0 && (
                    <div>
                      <SubHeading>Technical work</SubHeading>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-[1.6] text-[#3b3a36]">
                        {technicalWork.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(architectureIntro || architectureBullets.length > 0 || cs.architecture) && (
                    <div>
                      <SubHeading>Architecture</SubHeading>
                      {architectureIntro && (
                        <p className="mt-2 text-[14.5px] leading-[1.7] text-[#3b3a36]">
                          {architectureIntro}
                        </p>
                      )}
                      {architectureBullets.length > 0 && (
                        <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.6] text-[#3b3a36]">
                          {architectureBullets.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {cs.architecture && (
                        <div className="mt-4">
                          <ArchitectureDiagram data={cs.architecture} />
                        </div>
                      )}
                    </div>
                  )}

                  {decisions.length > 0 && (
                    <div>
                      <SubHeading>Key decisions and trade-offs</SubHeading>
                      <div className="mt-3 space-y-4">
                        {decisions.map((d, i) => (
                          <div
                            key={i}
                            className="rounded-2xl border border-[#eceae3] bg-[#fafaf8] p-5"
                          >
                            <h4 className="text-[14.5px] font-semibold text-[#111110]">
                              {i + 1}. {d.title}
                            </h4>
                            <dl className="mt-2.5 space-y-1.5 text-[13.5px] leading-relaxed text-[#4c4b46]">
                              <div>
                                <strong className="text-[#111110]">Chose:</strong> {d.chose}
                              </div>
                              <div>
                                <strong className="text-[#111110]">Not:</strong> {d.not}
                              </div>
                              <div>
                                <strong className="text-[#111110]">Why:</strong> {d.why}
                              </div>
                              <div>
                                <strong className="text-[#111110]">Downside:</strong> {d.downside}
                              </div>
                            </dl>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {engineeringHighlights.length > 0 && (
                    <div>
                      <SubHeading>Engineering highlights</SubHeading>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-[1.6] text-[#3b3a36]">
                        {engineeringHighlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#111110]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {(project.tech_stack || []).length > 0 && (
                    <div className="border-t border-[#f0eee8] pt-5">
                      <SubHeading>Stack</SubHeading>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {(project.tech_stack || []).map((t) => (
                          <span
                            key={t}
                            className="rounded-full border border-[#e5e3dc] bg-[#fafaf8] px-3.5 py-1 text-[12px] font-medium text-[#111110]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* 9. Development timeline */}
            {timeline.length > 0 && (
              <section className="rounded-[24px] border border-[#e7e5df] bg-white p-7 md:p-8">
                <SectionTitle>Development timeline</SectionTitle>
                <ol className="mt-5 space-y-4">
                  {timeline.map((step, i) => (
                    <li key={i} className="flex items-start gap-3.5">
                      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#111110]" />
                      <div>
                        <p className="text-[14.5px] font-semibold text-[#111110]">{step.title}</p>
                        <p className="mt-0.5 text-[14px] leading-relaxed text-[#5f5e59]">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          {/* Right 4-Col Sticky Project Info Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              <div className="rounded-[24px] border border-[#e7e5df] bg-white p-7">
                <h2 className="font-editorial text-[28px] leading-none text-[#111110]">
                  Project info
                </h2>
                <dl className="mt-5 divide-y divide-[#eceae3] text-[13.5px]">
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
              </div>
            </div>
          </aside>
        </div>

        {/* 10. Full-Width "The live product" Showcase Strip (when real screenshots exist) */}
        {liveScreens.length > 0 && (
          <section className="mt-7 rounded-[28px] border border-[#e7e5df] bg-white p-7 md:p-9">
            <SectionTitle>The live product</SectionTitle>
            <p className="mt-1.5 text-[13.5px] text-[#7c7a72]">{liveProductCaption}</p>

            <div className="mt-6 grid items-end gap-5 lg:grid-cols-12">
              {desktopLiveScreens.map((screen, idx) => (
                <figure
                  key={screen.url + idx}
                  className={`overflow-hidden rounded-2xl border border-[#e5e3dc] bg-[#fafaf8] shadow-[0_14px_34px_-24px_rgba(17,17,16,0.22)] ${
                    desktopLiveScreens.length === 1
                      ? mobileLiveScreens.length > 0
                        ? 'lg:col-span-9'
                        : 'lg:col-span-12'
                      : mobileLiveScreens.length > 0
                        ? 'lg:col-span-5'
                        : 'lg:col-span-6'
                  }`}
                >
                  <div className="flex items-center gap-1.5 border-b border-[#eceae3] bg-white px-3.5 py-2">
                    <span className="h-2 w-2 rounded-full bg-[#e5e3dc]" />
                    <span className="h-2 w-2 rounded-full bg-[#e5e3dc]" />
                    <span className="h-2 w-2 rounded-full bg-[#e5e3dc]" />
                  </div>
                  <img
                    src={screen.url}
                    alt={screen.caption || `${project.title} live desktop view ${idx + 1}`}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </figure>
              ))}

              {mobileLiveScreens.slice(0, 1).map((screen, idx) => (
                <figure
                  key={screen.url + idx}
                  className="mx-auto w-[210px] overflow-hidden rounded-[28px] border-[6px] border-[#171715] bg-white shadow-[0_22px_40px_-18px_rgba(17,17,16,0.34)] lg:col-span-2 lg:w-full"
                >
                  <div className="relative bg-white">
                    <span
                      className="absolute left-1/2 top-2 z-10 h-2 w-11 -translate-x-1/2 rounded-full bg-[#171715]"
                      aria-hidden="true"
                    />
                    <img
                      src={screen.url}
                      alt={screen.caption || `${project.title} live mobile view`}
                      className="aspect-[780/1688] w-full object-cover object-top"
                    />
                  </div>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Prev / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent projects"
            className="mt-10 flex items-center justify-between gap-4 border-t border-[#e7e5df] pt-6 text-[13.5px] font-medium text-[#111110]"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="inline-flex items-center gap-2 transition-opacity hover:opacity-70"
              >
                <ArrowLeft className="h-4 w-4 text-[#8e8c84]" />
                <span>{prevProject.title}</span>
              </Link>
            ) : (
              <span />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="inline-flex items-center gap-2 text-right transition-opacity hover:opacity-70"
              >
                <span>{nextProject.title}</span>
                <ArrowRight className="h-4 w-4 text-[#8e8c84]" />
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
      </div>

      <Footer settings={data.site_settings} />
    </main>
  );
}
