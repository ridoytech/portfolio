'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CalendarCheck,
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
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import DeviceShowcase from './DeviceShowcase';
import ProjectCard from './ProjectCard';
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

        <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {homeProjects.map((project) => (
            <ProjectCard key={project.id} project={project} headingLevel="h3" />
          ))}
        </div>
      </section>

      {/* 3. APPLIED AI SHOWCASE */}
      {featuredAiProject && (
        <section id="applied-ai" className="mockup-grid-bg border-y border-[#e7e5df] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid gap-6 md:grid-cols-2 md:items-end">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59] shadow-[0_2px_8px_-4px_rgba(17,17,16,0.08)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#e85a2c]" aria-hidden="true" />
                  Applied AI
                </span>
                <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                  AI that does <span className="italic">real work</span>
                </h2>
              </div>
              <p className="max-w-lg text-[15px] leading-relaxed text-[#5f5e59] md:justify-self-end">
                Grounded retrieval, strict tool schemas, and human-in-the-loop workflows built to stay reliable in production.
              </p>
            </div>

            <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
              {/* Wide Featured Card — Mockup on top, editorial details + 2x2 icon features below */}
              <article className="flex flex-col overflow-hidden rounded-[28px] border border-[#e7e5df] bg-white shadow-[0_20px_50px_-30px_rgba(17,17,16,0.16)] lg:col-span-2">
                <Link href={`/projects/${featuredAiProject.slug}`} className="group block">
                  <DeviceShowcase
                    title={featuredAiProject.title}
                    coverImage={featuredAiProject.cover_image_url}
                    desktopImage={featuredAiProject.case_study?.desktop_image}
                    mobileImage={featuredAiProject.case_study?.mobile_image}
                    mockupMode={featuredAiProject.case_study?.mockup_mode}
                    size="embedded"
                    flushTop
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-7 md:p-8">
                  <div>
                    <span className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#166534]">
                      <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                      </span>
                      Live in production
                    </span>

                    <h3 className="font-editorial mt-2.5 text-[32px] leading-[1.1] text-[#111110] md:text-[38px]">
                      {featuredAiProject.title}:{' '}
                      <span className="italic">booking, chat &amp; smart intake</span>
                    </h3>

                    <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
                      {[
                        {
                          Icon: MessageSquare,
                          title: 'Guided web chat & booking intake',
                          body: 'Answers common service questions, guides clients toward consultations, and captures structured leads without crossing into legal advice.',
                        },
                        {
                          Icon: CalendarCheck,
                          title: 'Fixed-fee scheduling workflow',
                          body: 'Transparent £96 (30-min) booking flow backed by IAA regulation credentials and instant confirmations for clients and staff.',
                        },
                        {
                          Icon: MessageCircle,
                          title: 'WhatsApp & multi-channel routing',
                          body: 'Direct WhatsApp, phone, and email touchpoints unified so enquiries never slip between scattered inbox threads.',
                        },
                        {
                          Icon: ShieldCheck,
                          title: 'Centralized dashboard & records',
                          body: 'Leads, appointments, fees, and confidential documents stored cleanly inside one regulated PostgreSQL workspace.',
                        },
                      ].map(({ Icon, title, body }) => (
                        <div key={title} className="flex items-start gap-3.5">
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#f8d8cc] bg-[#fff3ee] text-[#d94b1e]">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-[14px] font-semibold leading-snug text-[#111110]">
                              {title}
                            </p>
                            <p className="mt-1 text-[12.5px] leading-relaxed text-[#5f5e59]">
                              {body}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#f0eee8] pt-5">
                    <Link
                      href={`/projects/${featuredAiProject.slug}`}
                      className="group inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#c2410c] transition-colors hover:text-[#9a3412]"
                    >
                      <span>Read the {featuredAiProject.title} case study</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </article>

              {/* Right Stacked Column — High-contrast Deep Forest Pine card + clean white links card */}
              <div className="flex flex-col gap-6">
                <div className="relative overflow-hidden rounded-[28px] border border-[#143d31] bg-gradient-to-br from-[#0d2e24] via-[#0b261e] to-[#081c16] p-7 text-white shadow-[0_24px_50px_-28px_rgba(9,35,27,0.55)]">
                  <div
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-emerald-400/15 blur-2xl"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-200/80">
                        What I build with AI
                      </p>
                      <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-white/[0.06] text-emerald-300">
                        <Cpu className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {[
                        'LLM integration',
                        'AI agents & workflows',
                        'Conversational AI',
                        'RAG & pgvector',
                        'Document processing',
                        'Automated client intake',
                        'WhatsApp automation',
                        'Tool calling',
                        'Workflow automation',
                        'AI safety & guardrails',
                        'AI-native web apps',
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-white/90 transition-colors hover:border-emerald-300/40 hover:bg-white/[0.11]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col rounded-[28px] border border-[#e7e5df] bg-white p-7 shadow-[0_14px_36px_-26px_rgba(17,17,16,0.12)]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#8e8c84]">
                    {openSourceProjects.length > 0 ? 'Open-source AI engineering' : 'Live production builds'}
                  </p>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#5f5e59]">
                    {openSourceProjects.length > 0
                      ? 'Public demonstrations of clean, dependable architectures.'
                      : 'Explore other live platforms built with clear architecture and direct intake.'}
                  </p>

                  <div className="mt-5 flex flex-1 flex-col gap-3">
                    {(openSourceProjects.length > 0
                      ? openSourceProjects
                      : projects.filter((p) => p.id !== featuredAiProject.id)
                    )
                      .slice(0, 3)
                      .map((item) => (
                        <Link
                          key={item.id}
                          href={`/projects/${item.slug}`}
                          className="group flex items-start justify-between gap-3 rounded-2xl border border-[#eceae3] bg-[#fafaf8] px-4 py-3.5 transition-all duration-200 hover:border-[#0d2e24]/40 hover:bg-white hover:shadow-xs"
                        >
                          <div className="min-w-0">
                            <p className="text-[14.5px] font-semibold text-[#111110]">
                              {item.title}
                            </p>
                            <p className="mt-0.5 line-clamp-2 text-[12.5px] leading-snug text-[#5f5e59]">
                              {item.tagline || item.industry}
                            </p>
                          </div>
                          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8e8c84] transition-transform duration-200 group-hover:translate-x-[1.5px] group-hover:-translate-y-[1.5px] group-hover:text-[#0d2e24]" />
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
