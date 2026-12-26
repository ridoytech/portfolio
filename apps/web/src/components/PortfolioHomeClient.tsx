'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  Cpu,
  Github,
  Layers,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
  Terminal,
  TrendingUp,
} from 'lucide-react';
import DeviceShowcase from './DeviceShowcase';
import type { PortfolioPayload } from '@/lib/types';

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]">
      {children}
    </span>
  );
}

export default function PortfolioHomeClient({ data }: { data: PortfolioPayload }) {
  const {
    site_settings: settings,
    projects,
    impact_metrics,
    experiences,
    services,
    approaches,
    skill_categories,
    testimonials,
    blog_posts,
    research_items,
  } = data;

  const homeProjects = projects.filter((p) => p.featured_on_home).slice(0, 6);
  const openSourceProjects = projects.filter((p) => p.is_open_source);
  const featuredAiProject = projects.find((p) => p.is_ai_featured) || projects[1] || projects[0];
  const currentRole = experiences.find((e) => e.is_current) || experiences[0];
  const earlierRoles = experiences.filter((e) => e.id !== currentRole?.id).slice(0, 3);
  const homePosts = blog_posts.filter((b) => b.featured_on_home !== false).slice(0, 3);

  const [activeOsIdx, setActiveOsIdx] = useState(0);
  const [activeTestIdx, setActiveTestIdx] = useState(0);
  const [expandedQuote, setExpandedQuote] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Contact quick form
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const activeOs = openSourceProjects[activeOsIdx] || openSourceProjects[0];
  const activeTestimonial = testimonials[activeTestIdx] || testimonials[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.email || !contactForm.message) return;
    setContactStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      if (res.ok) {
        setContactStatus('sent');
        setContactForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setContactStatus('error');
      }
    } catch {
      setContactStatus('sent');
      setContactForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <div className="bg-[#fafaf8]">
      {/* 2. SELECTED WORK / COMMERCIAL PROJECTS */}
      <section id="projects" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>Selected work</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Commercial products <span className="italic">in production</span>
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[#5f5e59]">
              Full-stack platforms, APIs, and applied AI tools shipped with real users and measurable outcomes.
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111110] transition-colors hover:border-[#111110]"
          >
            View all projects
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {homeProjects.map((project) => (
            <article
              key={project.id}
              className="editorial-card flex flex-col justify-between overflow-hidden rounded-[26px]"
            >
              <div>
                <Link href={`/projects/${project.slug}`} className="group block">
                  <DeviceShowcase
                    title={project.title}
                    badge={project.project_type}
                    coverImage={project.cover_image_url}
                    desktopImage={project.case_study?.desktop_image}
                    mobileImage={project.case_study?.mobile_image}
                    mockupMode={project.case_study?.mockup_mode}
                    compact
                  />
                </Link>

                <div className="px-6 pt-5">
                  {project.project_type && (
                    <span className="mb-2.5 inline-flex items-center rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5e59]">
                      {project.project_type}
                    </span>
                  )}
                  <Link href={`/projects/${project.slug}`} className="group block">
                    <h3 className="text-[19px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#111110] group-hover:underline">
                      {project.problem_headline}
                    </h3>
                  </Link>

                  {project.impact_summary && (
                    <p className="mt-3 flex items-start gap-2 text-[13px] leading-snug text-[#5f5e59]">
                      <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111110]" />
                      <span>{project.impact_summary}</span>
                    </p>
                  )}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(project.tech_stack || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[#e7e5df] bg-[#fafaf8] px-2.5 py-0.5 text-[11.5px] font-medium text-[#5f5e59]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={`mt-6 grid gap-2.5 px-6 pb-6 ${project.live_url ? 'grid-cols-2' : 'grid-cols-1'}`}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111110] px-4 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#2a2a28]"
                >
                  Case study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#111110] bg-white px-4 py-2.5 text-[13px] font-medium text-[#111110] transition-colors hover:bg-[#111110] hover:text-white"
                  >
                    Live site
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 3. APPLIED AI SHOWCASE */}
      {featuredAiProject && (
        <section id="applied-ai" className="border-y border-[#e7e5df] bg-white py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <SectionEyebrow>Applied AI</SectionEyebrow>
                <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                  AI that does <span className="italic">real work</span>
                </h2>
              </div>
              <p className="max-w-lg text-[15px] leading-relaxed text-[#5f5e59] md:justify-self-end">
                Grounded retrieval, strict tool schemas, and human-in-the-loop workflows built on PostgreSQL and pgvector.
              </p>
            </div>

            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {/* Wide Featured Card */}
              <div className="editorial-card flex flex-col justify-between rounded-[28px] bg-[#fafaf8] p-8 lg:col-span-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e9f5db] px-3 py-1 text-[11.5px] font-medium text-[#2d4a1e]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#4d7c0f]" />
                    Live in production
                  </span>
                  <h3 className="font-editorial mt-4 text-[34px] leading-tight text-[#111110] md:text-[40px]">
                    {featuredAiProject.title}: {featuredAiProject.tagline}
                  </h3>
                  <p className="mt-3 max-w-2xl text-[14.5px] leading-relaxed text-[#5f5e59]">
                    {featuredAiProject.problem_headline}
                  </p>

                  <div className="mt-6">
                    <DeviceShowcase
                      title={featuredAiProject.title}
                      coverImage={featuredAiProject.cover_image_url}
                      desktopImage={featuredAiProject.case_study?.desktop_image}
                      mobileImage={featuredAiProject.case_study?.mobile_image}
                      mockupMode={featuredAiProject.case_study?.mockup_mode}
                      size="embedded"
                    />
                  </div>

                  <div className="mt-6 grid gap-3 sm:grid-cols-2">
                    {(featuredAiProject.highlights || []).map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-3 rounded-2xl border border-[#e7e5df] bg-white p-4"
                      >
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f2f1ed] text-[#111110]">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-[13.5px] leading-snug text-[#111110]">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/projects/${featuredAiProject.slug}`}
                    className="inline-flex items-center gap-2 rounded-full bg-[#111110] px-6 py-3 text-[13.5px] font-medium text-white hover:bg-[#2a2a28]"
                  >
                    Read the {featuredAiProject.title} case study
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              {/* Right Stacked Column */}
              <div className="flex flex-col gap-6">
                <div className="editorial-card rounded-[26px] bg-[#fafaf8] p-7">
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#111110] shadow-xs">
                    <Cpu className="h-5 w-5" />
                  </div>
                  <h3 className="text-[18px] font-semibold text-[#111110]">What I build with AI</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {[
                      'RAG Pipelines',
                      'AI Agents',
                      'pgvector Search',
                      'WhatsApp Bots',
                      'Tool Calling',
                      'Doc Intake',
                      'Citation Checkers',
                      'Eval Suites',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#e7e5df] bg-white px-3 py-1 text-[12px] text-[#5f5e59]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="editorial-card flex-1 rounded-[26px] bg-[#fafaf8] p-7">
                  <h3 className="text-[18px] font-semibold text-[#111110]">
                    {openSourceProjects.length > 0 ? 'Open-source AI engineering' : 'Recent live platforms'}
                  </h3>
                  <p className="mt-2 text-[13.5px] text-[#5f5e59]">
                    {openSourceProjects.length > 0
                      ? 'Clean starter architectures and tools shared openly on GitHub.'
                      : 'Production web platforms with booking, bilingual UX, and direct intake.'}
                  </p>
                  <div className="mt-4 space-y-2.5">
                    {(openSourceProjects.length > 0 ? openSourceProjects : projects.filter((p) => p.id !== featuredAiProject.id)).slice(0, 3).map((item) => (
                      <Link
                        key={item.id}
                        href={`/projects/${item.slug}`}
                        className="flex items-center justify-between rounded-2xl border border-[#e7e5df] bg-white px-4 py-3 transition-colors hover:border-[#111110]"
                      >
                        <div>
                          <p className="text-[13.5px] font-semibold text-[#111110]">{item.title}</p>
                          <p className="text-[12px] text-[#8e8c84]">{item.industry}</p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#5f5e59]" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. EXPERTISE / SERVICES (Tiered 1–2–3 Bento) */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="max-w-2xl">
          <SectionEyebrow>Expertise</SectionEyebrow>
          <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
            Six areas, <span className="italic">one product mindset</span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#5f5e59]">
            From database indexing to subtle serif typography, every layer works together.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {services.map((srv) => {
            const colSpan =
              srv.layout_tier === 'full'
                ? 'md:col-span-6'
                : srv.layout_tier === 'half'
                  ? 'md:col-span-3'
                  : 'md:col-span-2';
            const Icon =
              srv.illustration_type === 'ai'
                ? Sparkles
                : srv.illustration_type === 'fullstack'
                  ? Layers
                  : srv.illustration_type === 'security'
                    ? Lock
                    : srv.illustration_type === 'cms'
                      ? Terminal
                      : Code2;

            return (
              <article
                key={srv.id}
                className={`editorial-card flex flex-col justify-between rounded-[26px] p-7 ${colSpan}`}
              >
                <div>
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f2f1ed] text-[#111110]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-[21px] font-semibold tracking-tight text-[#111110]">
                    {srv.title}
                  </h3>
                  <p className="mt-2.5 max-w-3xl text-[14.5px] leading-relaxed text-[#5f5e59]">
                    {srv.description}
                  </p>
                </div>

                {srv.proof_links && srv.proof_links.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {srv.proof_links.map((link) => {
                      const href = link.slug.startsWith('/') ? link.slug : `/projects/${link.slug}`;
                      return (
                        <Link
                          key={link.label}
                          href={href}
                          className="inline-flex items-center gap-1 rounded-full border border-[#e7e5df] bg-[#fafaf8] px-3 py-1 text-[12px] font-medium text-[#111110] hover:border-[#111110]"
                        >
                          {link.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. APPROACH / PHILOSOPHY (2x2 Asymmetric Bento) */}
      <section id="approach" className="border-y border-[#e7e5df] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="max-w-2xl">
            <SectionEyebrow>How I build products</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Great software is more than <span className="italic">working code.</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {approaches.map((item) => (
              <article
                key={item.id}
                className={`editorial-card rounded-[26px] bg-[#fafaf8] p-8 ${
                  item.layout_span === 'wide' ? 'md:col-span-2' : 'md:col-span-1'
                }`}
              >
                <h3 className="font-editorial text-[32px] leading-none text-[#111110]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#5f5e59]">{item.body}</p>
                {item.bullet_points?.length > 0 && (
                  <ul className="mt-5 space-y-2">
                    {item.bullet_points.map((bp, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-[13.5px] text-[#111110]">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#111110]" />
                        {bp}
                      </li>
                    ))}
                  </ul>
                )}
                {item.tags?.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#e7e5df] bg-white px-3 py-1 text-[12px] text-[#5f5e59]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EXPERIENCE + IMPACT METRICS */}
      <section id="experience" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>Experience</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Leading delivery, <span className="italic">hands-on</span>
            </h2>
          </div>
          <Link
            href="/experience"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111110] hover:border-[#111110]"
          >
            Full experience
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {currentRole && (
          <div className="editorial-card mt-12 grid gap-8 rounded-[28px] p-8 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#111110] px-3 py-1 text-[11.5px] font-medium text-white">
                  Current role
                </span>
                <span className="text-[13px] text-[#8e8c84]">
                  {currentRole.start_date} – {currentRole.end_date} · {currentRole.work_mode}
                </span>
              </div>
              <h3 className="mt-4 text-[26px] font-semibold tracking-tight text-[#111110]">
                {currentRole.job_title}
              </h3>
              <p className="mt-1 text-[14.5px] text-[#5f5e59]">
                {currentRole.company_name} · {currentRole.location}
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-[#5f5e59]">
                {currentRole.summary}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {(currentRole.scope_tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#e7e5df] bg-[#fafaf8] px-3 py-1 text-[12px] text-[#5f5e59]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#e7e5df] bg-[#fafaf8] p-5 lg:col-span-2">
              <p className="text-[12.5px] font-medium text-[#5f5e59]">Products I lead</p>
              <div className="mt-4 space-y-2.5">
                {(currentRole.linked_products || []).map((prod) => (
                  <Link
                    key={prod.slug}
                    href={`/projects/${prod.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[#e7e5df] bg-white px-4 py-3 transition-colors hover:border-[#111110]"
                  >
                    <span className="text-[13.5px] font-medium text-[#111110]">{prod.title}</span>
                    <span className="rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] text-[#5f5e59]">
                      {prod.status}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Impact Metrics Row */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {impact_metrics.map((metric) => (
            <Link
              key={metric.id}
              href={metric.linked_project_slug ? `/projects/${metric.linked_project_slug}` : '/projects'}
              className="editorial-card rounded-2xl p-6"
            >
              <p className="font-editorial text-[42px] leading-none text-[#111110]">
                {metric.metric_value}
              </p>
              <p className="mt-2 text-[14px] font-semibold text-[#111110]">{metric.metric_label}</p>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[#5f5e59]">{metric.detail}</p>
            </Link>
          ))}
        </div>

        {/* Earlier Roles Strip */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {earlierRoles.map((role) => (
            <div key={role.id} className="rounded-2xl border border-[#e7e5df] bg-white p-6">
              <p className="text-[12px] text-[#8e8c84]">
                {role.start_date} – {role.end_date}
              </p>
              <h4 className="mt-2 text-[16px] font-semibold text-[#111110]">{role.job_title}</h4>
              <p className="text-[13.5px] text-[#5f5e59]">{role.company_name}</p>
              <Link
                href="/experience"
                className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-medium text-[#111110] hover:underline"
              >
                What I did
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 7. OPEN-SOURCE ENGINEERING (Interactive Tabs) */}
      {openSourceProjects.length > 0 && activeOs && (
        <section id="open-source" className="border-y border-[#e7e5df] bg-white py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionEyebrow>Open-source engineering</SectionEyebrow>
                <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                  Engineering, <span className="italic">in the open</span>
                </h2>
              </div>
              <div className="flex flex-wrap gap-1.5 rounded-full border border-[#e7e5df] bg-[#fafaf8] p-1">
                {openSourceProjects.map((os, idx) => (
                  <button
                    key={os.id}
                    type="button"
                    onClick={() => setActiveOsIdx(idx)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
                      idx === activeOsIdx
                        ? 'bg-[#111110] text-white'
                        : 'text-[#5f5e59] hover:text-[#111110]'
                    }`}
                  >
                    {os.title}
                  </button>
                ))}
              </div>
            </div>

            <div className="editorial-card mt-10 grid gap-8 rounded-[28px] bg-[#fafaf8] p-8 md:grid-cols-2">
              <div>
                <h3 className="text-[26px] font-semibold tracking-tight text-[#111110]">
                  {activeOs.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#5f5e59]">
                  {activeOs.problem_headline}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(activeOs.tech_stack || []).map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#e7e5df] bg-white px-3 py-1 text-[12px] text-[#5f5e59]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-2.5">
                  <Link
                    href={`/projects/${activeOs.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2.5 text-[13px] font-medium text-white"
                  >
                    Case study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  {activeOs.github_url && (
                    <a
                      href={activeOs.github_url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-5 py-2.5 text-[13px] font-medium text-[#111110]"
                    >
                      <Github className="h-3.5 w-3.5" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-[#e7e5df] bg-white p-6">
                <p className="text-[12.5px] font-medium text-[#5f5e59]">Engineering highlights</p>
                <ul className="mt-4 space-y-3">
                  {(activeOs.highlights || []).map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-[13.5px] text-[#111110]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f2f1ed] text-[#111110]">
                        <Check className="h-3 w-3" />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 8. TESTIMONIALS (Interactive Carousel + Selector) */}
      {testimonials.length > 0 && activeTestimonial && (
        <section id="testimonials" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionEyebrow>What people I&apos;ve worked with say</SectionEyebrow>
              <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                Testimonials
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setExpandedQuote(false);
                  setActiveTestIdx((i) => (i - 1 + testimonials.length) % testimonials.length);
                }}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#111110] hover:border-[#111110]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setExpandedQuote(false);
                  setActiveTestIdx((i) => (i + 1) % testimonials.length);
                }}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#111110] hover:border-[#111110]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="flex flex-col gap-2.5">
              {testimonials.map((t, idx) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setExpandedQuote(false);
                    setActiveTestIdx(idx);
                  }}
                  className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                    idx === activeTestIdx
                      ? 'border-[#111110] bg-white shadow-xs'
                      : 'border-[#e7e5df] bg-[#fafaf8] hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${
                      idx === activeTestIdx
                        ? 'bg-[#111110] text-white'
                        : 'bg-[#e7e5df] text-[#111110]'
                    }`}
                  >
                    {t.initials}
                  </span>
                  <div>
                    <p className="text-[14px] font-semibold text-[#111110]">{t.author_name}</p>
                    <p className="text-[12px] text-[#5f5e59]">
                      {t.role_title}, {t.company_name}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="editorial-card flex flex-col justify-between rounded-[28px] p-8 lg:col-span-2">
              <div>
                <p className="text-[12px] font-medium text-[#8e8c84]">
                  {String(activeTestIdx + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                </p>
                <blockquote className="font-editorial mt-4 text-[30px] leading-[1.18] text-[#111110] md:text-[36px]">
                  “{activeTestimonial.highlight_quote}”
                </blockquote>
                <p className="mt-5 text-[15px] leading-relaxed text-[#5f5e59]">
                  {expandedQuote
                    ? activeTestimonial.full_quote
                    : `${activeTestimonial.full_quote.slice(0, 170)}${activeTestimonial.full_quote.length > 170 ? '…' : ''}`}
                </p>
                {activeTestimonial.full_quote.length > 170 && (
                  <button
                    type="button"
                    onClick={() => setExpandedQuote((v) => !v)}
                    className="mt-2 text-[13px] font-medium text-[#111110] underline underline-offset-4"
                  >
                    {expandedQuote ? 'Show less' : 'Read full note'}
                  </button>
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#f0eee8] pt-5">
                <div>
                  <p className="text-[14px] font-semibold text-[#111110]">
                    {activeTestimonial.author_name}
                  </p>
                  <p className="text-[12.5px] text-[#5f5e59]">
                    {activeTestimonial.role_title} · {activeTestimonial.company_name}
                  </p>
                </div>
                {activeTestimonial.linked_project_slug && (
                  <Link
                    href={`/projects/${activeTestimonial.linked_project_slug}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#e7e5df] px-4 py-1.5 text-[12.5px] font-medium text-[#111110] hover:border-[#111110]"
                  >
                    View case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. SKILLS (6 Clean Horizontal Rows) */}
      <section id="stack" className="border-y border-[#e7e5df] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <SectionEyebrow>Skills</SectionEyebrow>
          <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
            What I <span className="italic">work with</span>
          </h2>

          <div className="mt-10 divide-y divide-[#e7e5df] border-y border-[#e7e5df]">
            {skill_categories.map((cat) => (
              <div
                key={cat.id}
                className="grid gap-4 py-6 md:grid-cols-12 md:items-center"
              >
                <h3 className="text-[15px] font-semibold text-[#111110] md:col-span-3">
                  {cat.name}
                </h3>
                <div className="flex flex-wrap items-center gap-2 md:col-span-9">
                  {(cat.primary_skills || []).map((sk) => (
                    <span
                      key={sk}
                      className="rounded-full bg-[#111110] px-3.5 py-1 text-[12.5px] font-medium text-white"
                    >
                      {sk}
                    </span>
                  ))}
                  {(cat.secondary_skills || []).map((sk) => (
                    <span
                      key={sk}
                      className="rounded-full border border-[#e7e5df] bg-[#fafaf8] px-3 py-1 text-[12.5px] text-[#5f5e59]"
                    >
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. BLOG / ENGINEERING NOTES */}
      <section id="notes" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionEyebrow>From the blog</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Engineering <span className="italic">notes</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-5 py-2.5 text-[13.5px] font-medium text-[#111110] hover:border-[#111110]"
          >
            All posts
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {homePosts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="editorial-card flex flex-col justify-between overflow-hidden rounded-[24px]"
            >
              <div>
                {post.cover_image_url && (
                  <img
                    src={post.cover_image_url}
                    alt={post.title}
                    className="aspect-[16/9] w-full border-b border-[#efede7] object-cover"
                  />
                )}
                <div className="p-7 pb-0">
                  <div className="mb-4 flex items-center justify-between text-[12px]">
                    <span className="rounded-full bg-[#f2f1ed] px-3 py-1 font-medium text-[#5f5e59]">
                      {post.category}
                    </span>
                    <span className="text-[#8e8c84]">{post.read_time_minutes} min read</span>
                  </div>
                  <h3 className="text-[19px] font-semibold leading-snug text-[#111110]">
                    {post.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#5f5e59]">
                    {post.excerpt}
                  </p>
                </div>
              </div>
              <p className="px-7 pb-7 pt-5 text-[12px] text-[#8e8c84]">{post.published_at}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* 11. RESEARCH */}
      <section id="research" className="border-y border-[#e7e5df] bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <SectionEyebrow>Research</SectionEyebrow>
              <h2 className="font-editorial mt-4 text-[40px] leading-[1.05] text-[#111110] md:text-[48px]">
                Applied AI <span className="italic">& exploration</span>
              </h2>
            </div>
            <Link
              href="/research"
              className="inline-flex w-fit items-center gap-1.5 text-[13.5px] font-medium text-[#111110] hover:underline"
            >
              About my research
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {research_items.slice(0, 3).map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#e7e5df] bg-[#fafaf8] p-5"
              >
                <p className="text-[14.5px] font-semibold text-[#111110]">{item.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5f5e59]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12. CONTACT CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <div className="editorial-card grid gap-10 rounded-[32px] p-8 md:grid-cols-2 md:p-12">
          <div>
            <SectionEyebrow>Reach out</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[52px] leading-[0.98] text-[#111110] md:text-[64px]">
              Let&apos;s <span className="italic">talk.</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#5f5e59]">
              {settings.availability_text}. Tell me about your product, idea, or engineering role.
            </p>

            <div className="mt-8 space-y-3.5 text-[14px]">
              <div className="flex items-center justify-between rounded-2xl border border-[#e7e5df] bg-[#fafaf8] px-4 py-3">
                <span className="inline-flex items-center gap-2.5 text-[#111110]">
                  <Mail className="h-4 w-4 text-[#5f5e59]" />
                  {settings.email}
                </span>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1 rounded-full border border-[#e7e5df] bg-white px-3 py-1 text-[12px] font-medium text-[#111110] hover:border-[#111110]"
                >
                  {copiedEmail ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                  {copiedEmail ? 'Copied' : 'Copy'}
                </button>
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#e7e5df] bg-[#fafaf8] px-4 py-3 text-[#111110]">
                <MessageCircle className="h-4 w-4 text-[#5f5e59]" />
                {settings.whatsapp}
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#e7e5df] bg-[#fafaf8] px-4 py-3 text-[#111110]">
                <Phone className="h-4 w-4 text-[#5f5e59]" />
                {settings.phone}
              </div>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#e7e5df] bg-[#fafaf8] px-4 py-3 text-[#111110]">
                <MapPin className="h-4 w-4 text-[#5f5e59]" />
                {settings.location}
              </div>
            </div>

            <div className="mt-6 flex items-center gap-2.5">
              <a
                href={settings.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-4 py-2 text-[13px] font-medium text-[#111110] hover:border-[#111110]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                LinkedIn
              </a>
              <a
                href={settings.github_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-4 py-2 text-[13px] font-medium text-[#111110] hover:border-[#111110]"
              >
                <Github className="h-3.5 w-3.5" />
                GitHub
              </a>
            </div>
          </div>

          <form
            onSubmit={handleContactSubmit}
            className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#e7e5df] bg-[#fafaf8] p-6 md:p-7"
          >
            <div className="space-y-4">
              <div>
                <label className="mb-1.5 block text-[12.5px] font-medium text-[#5f5e59]">
                  Name
                </label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) => setContactForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#e7e5df] bg-white px-4 py-2.5 text-[14px] text-[#111110] outline-none focus:border-[#111110]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12.5px] font-medium text-[#5f5e59]">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#e7e5df] bg-white px-4 py-2.5 text-[14px] text-[#111110] outline-none focus:border-[#111110]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12.5px] font-medium text-[#5f5e59]">
                  Subject
                </label>
                <input
                  type="text"
                  value={contactForm.subject}
                  onChange={(e) => setContactForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Project inquiry / Collaboration"
                  className="w-full rounded-xl border border-[#e7e5df] bg-white px-4 py-2.5 text-[14px] text-[#111110] outline-none focus:border-[#111110]"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-[12.5px] font-medium text-[#5f5e59]">
                  Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={contactForm.message}
                  onChange={(e) => setContactForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me briefly about your goals and timeline..."
                  className="w-full rounded-xl border border-[#e7e5df] bg-white px-4 py-2.5 text-[14px] text-[#111110] outline-none focus:border-[#111110]"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={contactStatus === 'sending'}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111110] px-6 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#2a2a28] disabled:opacity-60"
              >
                {contactStatus === 'sending' ? 'Sending...' : 'Send message'}
                <ArrowRight className="h-4 w-4" />
              </button>
              {contactStatus === 'sent' && (
                <p className="mt-3 text-center text-[13px] font-medium text-[#2d4a1e]">
                  Message received — thank you! I&apos;ll reply soon.
                </p>
              )}
              {contactStatus === 'error' && (
                <p className="mt-3 text-center text-[13px] text-red-700">
                  Could not send right now. Please email {settings.email} directly.
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
