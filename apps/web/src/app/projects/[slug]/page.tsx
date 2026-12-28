import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import DeviceShowcase from '@/components/DeviceShowcase';
import ArchitectureDiagram from '@/components/ArchitectureDiagram';
import BeforeAfterDiagram, { type BeforeAfterData } from '@/components/BeforeAfterDiagram';
import ReadingProgress from '@/components/ReadingProgress';
import ArticleToc from '@/components/ArticleToc';
import Reveal from '@/components/Reveal';
import { fetchPortfolio, fetchProjectBySlug } from '@/lib/api';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: 'Project not found' };
  const desc = project.tagline || project.problem_headline || `${project.title} case study by Irfan Hasan.`;
  const canonical = `/projects/${project.slug}`;
  const ogImg = project.case_study?.desktop_image || project.cover_image_url;
  return {
    title: `${project.title} — Case Study`,
    description: desc,
    alternates: { canonical },
    openGraph: {
      title: `${project.title} — Case Study | Irfan Hasan`,
      description: desc,
      url: `https://irfanhasan.xyz${canonical}`,
      type: 'article',
      images: ogImg ? [ogImg] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study`,
      description: desc,
    },
  };
}

interface ProjectAccent {
  hex: string;
  dot: string;
  text: string;
  pill: string;
}

const PROJECT_ACCENTS: Record<string, ProjectAccent> = {
  'stonebridge-legal': {
    hex: '#be123c',
    dot: 'bg-[#be123c]',
    text: 'text-[#be123c]',
    pill: 'border-[#fecdd3] bg-[#fff1f2] text-[#be123c]',
  },
  'mountenna-edu': {
    hex: '#2563eb',
    dot: 'bg-[#2563eb]',
    text: 'text-[#1d4ed8]',
    pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]',
  },
  'madison-bloom': {
    hex: '#db2777',
    dot: 'bg-[#db2777]',
    text: 'text-[#be185d]',
    pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]',
  },
  'sobha-restaurant': {
    hex: '#d97706',
    dot: 'bg-[#d97706]',
    text: 'text-[#b45309]',
    pill: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
  },
  'mbs-builders': {
    hex: '#0d9488',
    dot: 'bg-[#0d9488]',
    text: 'text-[#0f766e]',
    pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]',
  },
  'off-the-boat': {
    hex: '#ea580c',
    dot: 'bg-[#ea580c]',
    text: 'text-[#c2410c]',
    pill: 'border-[#fed7aa] bg-[#fff7ed] text-[#c2410c]',
  },
  'bd-lawyers': {
    hex: '#0284c7',
    dot: 'bg-[#0284c7]',
    text: 'text-[#0369a1]',
    pill: 'border-[#bae6fd] bg-[#f0f9ff] text-[#0369a1]',
  },
};

const FALLBACK_ACCENTS: ProjectAccent[] = [
  { hex: '#2563eb', dot: 'bg-[#2563eb]', text: 'text-[#1d4ed8]', pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]' },
  { hex: '#0d9488', dot: 'bg-[#0d9488]', text: 'text-[#0f766e]', pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]' },
  { hex: '#db2777', dot: 'bg-[#db2777]', text: 'text-[#be185d]', pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]' },
];

function getProjectAccent(slug: string): ProjectAccent {
  if (PROJECT_ACCENTS[slug]) return PROJECT_ACCENTS[slug];
  const hash = slug.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return FALLBACK_ACCENTS[hash % FALLBACK_ACCENTS.length];
}

function SectionTitle({
  children,
  dotClass,
}: {
  children: React.ReactNode;
  dotClass?: string;
}) {
  return (
    <div className="flex items-center gap-2.5">
      {dotClass && <span className={`h-2 w-2 shrink-0 rounded-full ${dotClass}`} aria-hidden="true" />}
      <h2 className="font-editorial text-[32px] leading-[1.06] tracking-[-0.01em] text-[#111110] md:text-[36px]">
        {children}
      </h2>
    </div>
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

  const accent = getProjectAccent(project.slug);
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

  const tocItems = [
    { id: 'in-short', label: 'In short' },
    ...(phases.length > 0 ? [{ id: 'phases', label: 'Project phases' }] : []),
    ...(problemParagraphs.length > 0 || beforeAfter ? [{ id: 'problem', label: 'The problem' }] : []),
    ...(whatIBuiltParagraphs.length > 0 ? [{ id: 'what-i-built', label: 'Project scope' }] : []),
    ...(myRole ? [{ id: 'my-role', label: 'My contribution' }] : []),
    ...(resultMetrics.length > 0 || resultsSummary || resultsList.length > 0
      ? [{ id: 'results', label: 'Results' }]
      : []),
    ...(keyFeatures.length > 0 || flow.length > 0 ? [{ id: 'key-features', label: 'Key features' }] : []),
    ...(hasHowItsBuilt ? [{ id: 'how-its-built', label: "How it's built" }] : []),
    ...(timeline.length > 0 ? [{ id: 'timeline', label: 'Development timeline' }] : []),
    ...(liveScreens.length > 0 ? [{ id: 'live-product', label: 'The live product' }] : []),
  ];

  const projectJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.tagline || project.problem_headline,
        url: `https://irfanhasan.xyz/projects/${project.slug}`,
        author: {
          '@type': 'Person',
          name: data.site_settings.owner_name,
          url: 'https://irfanhasan.xyz',
        },
        keywords: (project.tech_stack || []).join(', '),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://irfanhasan.xyz' },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: 'https://irfanhasan.xyz/projects' },
          {
            '@type': 'ListItem',
            position: 3,
            name: project.title,
            item: `https://irfanhasan.xyz/projects/${project.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd) }}
      />
      <ReadingProgress color={accent.hex} />
      <Navbar settings={data.site_settings} />

      <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
        {/* Back + Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#78766e]">
            <Link href="/" className="transition-colors hover:text-[#111110]">Home</Link>
            <span>/</span>
            <Link href="/projects" className="transition-colors hover:text-[#111110]">Projects</Link>
            <span>/</span>
            <span className="font-semibold text-[#111110]">{project.title}</span>
          </nav>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5f5e59] transition-colors hover:text-[#111110]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All projects
          </Link>
        </div>

        {/* Hero Header Card */}
        <header
          className="hero-enter card-elevated mt-5 rounded-[28px] p-7 md:p-10"
          style={{ animationDelay: '50ms' }}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11.5px] font-semibold ${accent.pill}`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${accent.dot}`} />
              {project.category || project.project_type}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-[#fafaf8] px-3 py-1 text-[11.5px] font-medium text-[#5f5e59]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              {project.status}
            </span>
          </div>

          <h1 className="font-editorial mt-5 text-[48px] leading-[1.02] tracking-[-0.015em] text-[#111110] md:text-[66px]">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-[#5f5e59]">
            {project.tagline || project.problem_headline}
          </p>

          <div className="mt-7 grid gap-5 border-y border-[#eceae3] py-5 sm:grid-cols-3">
            <div className="sm:pr-4">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#8e8c84]">
                Role
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold leading-snug text-[#111110]">
                {project.role}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#8e8c84]">
                Timeline
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold text-[#111110]">
                {project.date_range}
              </p>
            </div>
            <div>
              <p className="text-[11.5px] font-medium uppercase tracking-[0.08em] text-[#8e8c84]">
                Client / Industry
              </p>
              <p className="mt-1.5 text-[14.5px] font-semibold text-[#111110]">
                {project.client_name || project.industry || project.category}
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-6 py-3 text-[13.5px] font-medium text-white shadow-[0_12px_24px_-12px_rgba(17,17,16,0.45)] transition-transform hover:-translate-y-0.5 hover:bg-[#2a2a28]"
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dcd9d0] bg-white px-6 py-3 text-[13.5px] font-medium text-[#111110] transition-colors hover:border-[#111110]"
                >
                  <Github className="h-4 w-4" />
                  Source code
                </a>
              )}
            </div>
          )}
        </header>

        {/* Full-Width Device Showcase Banner */}
        <div className="hero-enter-scale mt-7" style={{ animationDelay: '160ms' }}>
          <DeviceShowcase
            title={project.title}
            coverImage={project.cover_image_url}
            desktopImage={cs.desktop_image}
            mobileImage={cs.mobile_image}
            mockupMode={cs.mockup_mode}
            dotColor={accent.hex}
            size="hero"
          />
        </div>

        {/* 2-Column Case Study Body + Sticky Sidebar */}
        <div className="mt-9 grid gap-8 lg:grid-cols-12">
          {/* Left 8-Col Main Narrative */}
          <div className="space-y-6 lg:col-span-8">
            {/* 1. In short */}
            <Reveal variant="up" delay={60}>
              <section
                id="in-short"
                className="card-elevated scroll-mt-24 overflow-hidden rounded-[24px] p-7 md:p-8"
                style={{ borderLeft: `4px solid ${accent.hex}` }}
              >
                <SectionTitle dotClass={accent.dot}>In short</SectionTitle>
                <p className="mt-3.5 text-[15.5px] leading-[1.72] text-[#3b3a36]">
                  {cs.in_short || project.problem_headline}
                </p>
              </section>
            </Reveal>

            {/* 2. Project phases */}
            {phases.length > 0 && (
              <section id="phases" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>Project phases</SectionTitle>
                <ol className="mt-5 space-y-3 text-[14.5px] leading-[1.65] text-[#3b3a36]">
                  {phases.map((phase, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border text-[10.5px] font-bold ${accent.pill}`}
                      >
                        {i + 1}
                      </span>
                      <span>{phase}</span>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {/* 3. The problem + Before/After diagram */}
            {(problemParagraphs.length > 0 || beforeAfter) && (
              <section id="problem" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>The problem</SectionTitle>
                <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.72] text-[#3b3a36]">
                  {problemParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {beforeAfter && <BeforeAfterDiagram data={beforeAfter} />}
                {problemClosing && (
                  <p className="mt-4 text-[15px] leading-[1.72] text-[#3b3a36]">{problemClosing}</p>
                )}
              </section>
            )}

            {/* 4. Project scope & solution */}
            {whatIBuiltParagraphs.length > 0 && (
              <section id="what-i-built" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>Project scope &amp; solution</SectionTitle>
                <div className="mt-3.5 space-y-3.5 text-[15px] leading-[1.72] text-[#3b3a36]">
                  {whatIBuiltParagraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}

            {/* 5. My contribution */}
            {myRole && (
              <section id="my-role" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>My contribution</SectionTitle>
                <p className="mt-3.5 text-[15px] leading-[1.72] text-[#3b3a36]">{myRole}</p>
              </section>
            )}

            {/* 6. Results */}
            {(resultMetrics.length > 0 || resultsSummary || resultsList.length > 0) && (
              <section id="results" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle dotClass={accent.dot}>Results</SectionTitle>
                {resultMetrics.length > 0 && (
                  <div
                    className={`mt-5 grid gap-3.5 ${
                      resultMetrics.length >= 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                    }`}
                  >
                    {resultMetrics.map((m, i) => (
                      <div
                        key={i}
                        className="rounded-2xl border border-[#eceae3] bg-[#fafaf8] px-5 py-4 shadow-[0_6px_16px_-12px_rgba(17,17,16,0.14)]"
                        style={{ borderTop: `3px solid ${accent.hex}` }}
                      >
                        <p className="font-editorial text-[36px] leading-none text-[#111110]">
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
                  <p className="mt-5 text-[15px] leading-[1.72] text-[#3b3a36]">{resultsSummary}</p>
                )}
                {!resultsSummary && resultsList.length > 0 && (
                  <ul className="mt-5 space-y-2.5 text-[14.5px] text-[#3b3a36]">
                    {resultsList.map((r, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* 7. Key features */}
            {(keyFeatures.length > 0 || flow.length > 0) && (
              <section id="key-features" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>Key features</SectionTitle>
                {flow.length > 0 && (
                  <div className="mt-5 rounded-2xl border border-[#eceae3] bg-[#fafaf8] p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2">
                      {flow.map((step, i) => (
                        <div key={step + i} className="flex items-center gap-2">
                          <div className="rounded-xl border border-[#e1dfd7] bg-white px-3.5 py-2 text-[12.5px] font-medium text-[#111110] shadow-xs">
                            <span className={`mr-1.5 text-[10.5px] font-bold ${accent.text}`}>
                              0{i + 1}
                            </span>
                            {step}
                          </div>
                          {i < flow.length - 1 && (
                            <ArrowRight className="ba-arrow-nudge h-3.5 w-3.5 shrink-0 text-[#9c9a92]" />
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
                  <ul className="mt-5 space-y-2.5 text-[14.5px] leading-[1.65] text-[#3b3a36]">
                    {keyFeatures.map((feat, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {/* 8. How it's built */}
            {hasHowItsBuilt && (
              <section id="how-its-built" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>How it&apos;s built</SectionTitle>

                <div className="mt-6 space-y-7">
                  {approach && (
                    <div>
                      <SubHeading>Approach</SubHeading>
                      <p className="mt-2 text-[14.5px] leading-[1.72] text-[#3b3a36]">{approach}</p>
                    </div>
                  )}

                  {technicalWork.length > 0 && (
                    <div>
                      <SubHeading>Technical work</SubHeading>
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-[1.62] text-[#3b3a36]">
                        {technicalWork.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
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
                        <p className="mt-2 text-[14.5px] leading-[1.72] text-[#3b3a36]">
                          {architectureIntro}
                        </p>
                      )}
                      {architectureBullets.length > 0 && (
                        <ul className="mt-2.5 space-y-2 text-[14px] leading-[1.62] text-[#3b3a36]">
                          {architectureBullets.map((item, i) => (
                            <li key={i} className="flex items-start gap-3">
                              <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                      {cs.architecture && (
                        <div className="mt-4">
                          <ArchitectureDiagram data={cs.architecture} accentColor={accent.hex} />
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
                              <span className={`mr-1.5 ${accent.text}`}>0{i + 1}.</span>
                              {d.title}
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
                      <ul className="mt-2.5 space-y-2 text-[14.5px] leading-[1.62] text-[#3b3a36]">
                        {engineeringHighlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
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
                            className={`rounded-full border px-3.5 py-1 text-[12px] font-medium ${accent.pill}`}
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
              <section id="timeline" className="card-elevated scroll-mt-24 rounded-[24px] p-7 md:p-8">
                <SectionTitle>Development timeline</SectionTitle>
                <ol className="relative mt-6 space-y-5 border-l border-[#e7e5df] pl-6">
                  {timeline.map((step, i) => (
                    <li key={i} className="relative">
                      <span
                        className={`absolute -left-[35px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border text-[10px] font-bold ${accent.pill}`}
                      >
                        {i + 1}
                      </span>
                      <p className="text-[14.5px] font-semibold text-[#111110]">{step.title}</p>
                      <p className="mt-1 text-[14px] leading-relaxed text-[#5f5e59]">
                        {step.description}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            )}
          </div>

          {/* Right 4-Col Sticky Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-5">
              {/* Quick Jump TOC */}
              <ArticleToc title="On this page" items={tocItems} accentColor={accent.hex} />

              {/* Project info card */}
              <div className="card-elevated rounded-[22px] p-6">
                <h2 className="font-editorial text-[26px] leading-none text-[#111110]">
                  Project info
                </h2>
                <dl className="mt-4 divide-y divide-[#eceae3] text-[13.5px]">
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#8e8c84]">Client</dt>
                    <dd className="text-right font-semibold text-[#111110]">
                      {project.client_name || 'Independent'}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#8e8c84]">Industry</dt>
                    <dd className="text-right font-semibold text-[#111110]">
                      {project.industry || project.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-[#8e8c84]">Category</dt>
                    <dd className="text-right font-semibold text-[#111110]">
                      {project.project_type}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Teal-Obsidian CTA card */}
              <div className="rounded-[24px] border border-[#184040] bg-gradient-to-br from-[#0d2424] to-[#081718] p-6 text-white shadow-[0_20px_42px_-20px_rgba(8,23,24,0.48)]">
                <p className="text-[15px] font-semibold">Building something similar?</p>
                <p className="mt-2 text-[13px] leading-relaxed text-[#bed3d2]">
                  From architecture to production launch with Next.js, NestJS, PostgreSQL, and applied AI.
                </p>
                <Link
                  href="/contact"
                  className="mt-5 inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#0d9488] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#0f766e]"
                >
                  Start a conversation
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* 10. Full-Width "The live product" Showcase Strip */}
        {liveScreens.length > 0 && (
          <section id="live-product" className="card-elevated mt-8 scroll-mt-24 rounded-[28px] p-7 md:p-9">
            <SectionTitle dotClass={accent.dot}>The live product</SectionTitle>
            <p className="mt-1.5 text-[13.5px] text-[#7c7a72]">{liveProductCaption}</p>

            <div className="mt-6 grid items-end gap-5 lg:grid-cols-12">
              {desktopLiveScreens.map((screen, idx) => (
                <figure
                  key={screen.url + idx}
                  className={`overflow-hidden rounded-2xl border border-[#e5e3dc] bg-[#fafaf8] shadow-[0_14px_34px_-22px_rgba(17,17,16,0.22)] ${
                    desktopLiveScreens.length === 1
                      ? mobileLiveScreens.length > 0
                        ? 'lg:col-span-9'
                        : 'lg:col-span-12'
                      : mobileLiveScreens.length > 0
                        ? 'lg:col-span-5'
                        : 'lg:col-span-6'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-[#eceae3] bg-white px-3.5 py-2">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#e5e3dc]" />
                      <span className="h-2 w-2 rounded-full bg-[#e5e3dc]" />
                      <span className="h-2 w-2 rounded-full bg-[#e5e3dc]" />
                    </div>
                    {screen.caption && (
                      <figcaption className="text-[10.5px] font-medium text-[#8e8c84]">
                        {screen.caption}
                      </figcaption>
                    )}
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

        {/* Elevated Prev / Next Case Study Cards */}
        {(prevProject || nextProject) && (
          <nav
            aria-label="Adjacent projects"
            className="mt-12 grid gap-4 border-t border-[#eceae3] pt-8 sm:grid-cols-2"
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="card-elevated group flex items-center justify-between gap-4 rounded-[22px] p-5 hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3e0d8] bg-[#fafaf8] text-[#5f5e59] transition-transform group-hover:-translate-x-0.5 group-hover:text-[#111110]">
                    <ArrowLeft className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8e8c84]">
                      Previous case study
                    </p>
                    <p className="font-editorial mt-0.5 text-[24px] leading-tight text-[#111110]">
                      {prevProject.title}
                    </p>
                  </div>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextProject ? (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="card-elevated group flex items-center justify-end gap-4 rounded-[22px] p-5 text-right hover:-translate-y-0.5"
              >
                <div className="flex items-center gap-3.5">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8e8c84]">
                      Next case study
                    </p>
                    <p className="font-editorial mt-0.5 text-[24px] leading-tight text-[#111110]">
                      {nextProject.title}
                    </p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e3e0d8] bg-[#fafaf8] text-[#5f5e59] transition-transform group-hover:translate-x-0.5 group-hover:text-[#111110]">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            ) : (
              <div />
            )}
          </nav>
        )}
      </div>

      <Footer settings={data.site_settings} />
    </main>
  );
}
