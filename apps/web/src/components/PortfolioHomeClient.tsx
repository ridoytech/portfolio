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
import ServiceVisual from './ServiceVisuals';
import ApproachVisual from './ApproachVisuals';
import ExperienceMetricVisual from './ExperienceVisuals';
import BlogCard from './BlogCard';
import Reveal from './Reveal';
import type { PortfolioPayload } from '@/lib/types';

function SectionEyebrow({ children, dot = '#0891b2' }: { children: React.ReactNode; dot?: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-[#dedbd2] bg-white px-3.5 py-1 text-[12px] font-medium text-[#4c4b46] shadow-[0_1px_3px_rgba(17,17,16,0.05)]">
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: dot }} aria-hidden="true" />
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

  const homeProjects = projects
    .filter((p) => p.featured_on_home && !p.is_open_source)
    .slice(0, 6);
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
    <div className="bg-[#ffffff]">
      {/* 2. SELECTED WORK / COMMERCIAL PROJECTS */}
      <section id="projects" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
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
        </Reveal>

        <div className="mt-12 grid gap-x-7 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {homeProjects.map((project, idx) => (
            <Reveal key={project.id} delay={(idx % 3) * 80} variant="up">
              <ProjectCard project={project} headingLevel="h3" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. APPLIED AI SHOWCASE — Matte Obsidian Split Stage + Elevated Warm Cards */}
      {featuredAiProject && (
        <section id="applied-ai" className="border-y border-[#eceae3] bg-[#ffffff] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionEyebrow dot="#e11d48">Applied AI &amp; Automation</SectionEyebrow>
                <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                  Intelligent systems, <span className="italic text-[#be123c]">shipped safely</span>
                </h2>
              </div>
              <p className="max-w-md text-[15px] leading-relaxed text-[#5f5e59]">
                Practical intake, retrieval, and workflow automation engineered inside strict business guardrails.
              </p>
            </div>
            </Reveal>

            {/* Single Commanding Crimson-Charcoal Split Showcase Card */}
            <Reveal delay={90} variant="scale">
            <article className="relative mt-12 overflow-hidden rounded-[30px] border border-[#352028] bg-gradient-to-br from-[#1c1317] to-[#120c0f] p-7 text-white shadow-[0_2px_6px_rgba(17,17,16,0.12),0_26px_54px_-18px_rgba(17,17,16,0.44)] md:p-10 lg:p-12">
              <div className="relative grid items-center gap-10 lg:grid-cols-12">
                {/* Left Narrative Column */}
                <div className="lg:col-span-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#fb7185]/35 bg-[#e11d48]/12 px-3.5 py-1 text-[11.5px] font-medium text-rose-100">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#fb7185]" aria-hidden="true" />
                    Featured production system
                  </span>

                  <h3 className="font-editorial mt-5 text-[36px] leading-[1.06] text-white md:text-[44px]">
                    {featuredAiProject.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-[#cbc0c4]">
                    Fixed-fee UK immigration booking, guided enquiry routing, and a unified PostgreSQL workspace keeping client files strictly isolated.
                  </p>

                  {/* Inline Proof Metrics */}
                  <div className="mt-7 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
                    <div>
                      <p className="font-editorial text-[30px] leading-none text-white">30+</p>
                      <p className="mt-1 text-[11.5px] text-rose-200/70">Service pages</p>
                    </div>
                    <div>
                      <p className="font-editorial text-[30px] leading-none text-white">£96</p>
                      <p className="mt-1 text-[11.5px] text-rose-200/70">30-min booking</p>
                    </div>
                    <div>
                      <p className="font-editorial text-[30px] leading-none text-white">24/7</p>
                      <p className="mt-1 text-[11.5px] text-rose-200/70">Smart intake</p>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <Link
                      href={`/projects/${featuredAiProject.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-[#e11d48] px-6 py-3 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(225,29,72,0.6)] transition-colors hover:bg-[#be123c]"
                    >
                      Explore case study
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <Link
                      href="/projects"
                      className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-[13px] font-medium text-white/90 transition-colors hover:border-[#fb7185]/60 hover:bg-[#e11d48]/10"
                    >
                      All projects
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Mockup Stage */}
                <div className="lg:col-span-7">
                  <Link
                    href={`/projects/${featuredAiProject.slug}`}
                    className="group block overflow-hidden rounded-[22px] border border-white/15 bg-white shadow-[0_28px_60px_-20px_rgba(0,0,0,0.58)] transition-transform duration-500 hover:-translate-y-1"
                  >
                    <DeviceShowcase
                      title={featuredAiProject.title}
                      coverImage={featuredAiProject.cover_image_url}
                      desktopImage={featuredAiProject.case_study?.desktop_image}
                      mobileImage={featuredAiProject.case_study?.mobile_image}
                      mockupMode={featuredAiProject.case_study?.mockup_mode}
                      size="embedded"
                      dotColor="#e11d48"
                      flushTop
                    />
                  </Link>
                </div>
              </div>
            </article>

            {/* 4-Column Elevated Capability Cards */}
            <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  num: '01',
                  Icon: MessageSquare,
                  title: 'Guided Web Chat',
                  body: 'Answers common FAQs and directs visitors toward bookings without offering risky legal advice.',
                },
                {
                  num: '02',
                  Icon: CalendarCheck,
                  title: 'Fixed-Fee Booking',
                  body: 'Displays £80 + VAT upfront alongside IAA regulation proof with instant email confirmations.',
                },
                {
                  num: '03',
                  Icon: MessageCircle,
                  title: 'WhatsApp Intake',
                  body: 'Unifies direct WhatsApp, phone, and email inquiries inside one responsive client flow.',
                },
                {
                  num: '04',
                  Icon: ShieldCheck,
                  title: 'Regulated Workspace',
                  body: 'Separates public pages from private appointments, fee rules, and encrypted client records.',
                },
              ].map(({ num, Icon, title, body }) => (
                <div
                  key={num}
                  className="card-elevated rounded-[22px] p-6 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#fecdd3] bg-[#fff1f2] text-[#be123c]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-[11.5px] font-semibold tabular-nums text-[#8e8c84]">
                      {num}
                    </span>
                  </div>
                  <h4 className="mt-4 text-[15px] font-semibold text-[#111110]">{title}</h4>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#5f5e59]">{body}</p>
                </div>
              ))}
            </div>

            {/* Single-Row Elevated Core AI Stack Rail */}
            <div className="card-elevated mt-6 flex flex-col gap-4 rounded-[22px] px-6 py-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex shrink-0 items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#be123c] text-white shadow-[0_6px_14px_-4px_rgba(190,18,60,0.5)]">
                  <Cpu className="h-4 w-4" />
                </span>
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#9f1239]">
                  Core AI &amp; Automation Stack
                </span>
              </div>

              <div className="flex flex-wrap gap-2 lg:flex-nowrap">
                {[
                  'LLM Integration',
                  'AI Agents',
                  'RAG & pgvector',
                  'Tool Calling',
                  'WhatsApp Bots',
                  'Doc Intake',
                  'Safety Guardrails',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="whitespace-nowrap rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-[11.5px] font-semibold text-[#9f1239]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* 4. EXPERTISE / SERVICES (Animated 1–2–3 Tiered Bento) */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <SectionEyebrow dot="#db2777">Expertise</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Six areas, <span className="italic">one product mindset</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#5f5e59]">
            Software engineering at the core, applied AI as the specialisation, and the product judgement that ties them together.
          </p>
        </div>
        </Reveal>

        <Reveal delay={100} variant="up">
        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {services.map((srv) => {
            const isFull = srv.layout_tier === 'full';
            const colSpan = isFull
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

            /* Original vibrant palette per Expertise card (zero overlap with reference!) */
            const accentMap: Record<
              string,
              { iconBg: string; pill: string; solidIcon: string }
            > = {
              ai: {
                iconBg: 'border-[#a5f3fc] bg-[#ecfeff] text-[#0891b2]',
                pill: 'border-[#a5f3fc] bg-[#ecfeff] text-[#0e7490] hover:border-[#06b6d4]',
                solidIcon: 'bg-[#06b6d4] text-white shadow-[0_8px_22px_-6px_rgba(6,182,212,0.7)]',
              },
              cms: {
                iconBg: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#db2777]',
                pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d] hover:border-[#db2777]',
                solidIcon: 'bg-[#db2777] text-white',
              },
              fullstack: {
                iconBg: 'border-[#bfdbfe] bg-[#eff6ff] text-[#2563eb]',
                pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8] hover:border-[#2563eb]',
                solidIcon: 'bg-[#2563eb] text-white',
              },
              ux: {
                iconBg: 'border-[#fed7aa] bg-[#fff7ed] text-[#ea580c]',
                pill: 'border-[#fed7aa] bg-[#fff7ed] text-[#c2410c] hover:border-[#ea580c]',
                solidIcon: 'bg-[#ea580c] text-white',
              },
              security: {
                iconBg: 'border-[#d9f99d] bg-[#f7fee7] text-[#4d7c0f]',
                pill: 'border-[#d9f99d] bg-[#f7fee7] text-[#3f6212] hover:border-[#65a30d]',
                solidIcon: 'bg-[#65a30d] text-white',
              },
              leadership: {
                iconBg: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0d9488]',
                pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e] hover:border-[#0d9488]',
                solidIcon: 'bg-[#0d9488] text-white',
              },
            };
            const accent = accentMap[srv.illustration_type] || accentMap.fullstack;

            /* Row 1 Featured Full-Width Card — Deep Plum-Charcoal + Electric Cyan AI Chat */
            if (isFull) {
              return (
                <article
                  key={srv.id}
                  className="grid items-center gap-8 overflow-hidden rounded-[30px] border border-[#2a2335] bg-gradient-to-br from-[#191522] to-[#100e16] p-7 text-white shadow-[0_2px_6px_rgba(17,17,16,0.12),0_26px_54px_-18px_rgba(17,17,16,0.44)] md:col-span-6 md:p-9 lg:grid-cols-12"
                >
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${accent.solidIcon}`}>
                        <Icon className="h-5 w-5" />
                      </span>
                      <h3 className="font-editorial mt-5 text-[36px] leading-[1.06] text-white md:text-[42px]">
                        {srv.title}
                      </h3>
                      <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-[#bcb7c6]">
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
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-[12px] font-medium text-white/95 transition-colors hover:border-[#22d3ee] hover:bg-[#06b6d4]/20"
                            >
                              {link.label}
                              <ArrowUpRight className="h-3 w-3" />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-7">
                    <ServiceVisual type={srv.illustration_type} />
                  </div>
                </article>
              );
            }

            /* Rows 2 & 3 — Pure White Elevated Cards with Unique Per-Card Jewel Colors */
            return (
              <article
                key={srv.id}
                className={`card-elevated flex flex-col justify-between overflow-hidden rounded-[26px] p-4 hover:-translate-y-0.5 sm:p-5 ${colSpan}`}
              >
                <div>
                  <ServiceVisual type={srv.illustration_type} />

                  <div className="mt-5 flex items-start gap-3">
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${accent.iconBg}`}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <h3
                      className={`font-editorial leading-[1.1] text-[#111110] ${
                        srv.layout_tier === 'half' ? 'text-[26px]' : 'text-[23px]'
                      }`}
                    >
                      {srv.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#5f5e59]">
                    {srv.description}
                  </p>
                </div>

                {srv.proof_links && srv.proof_links.length > 0 && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {srv.proof_links.map((link) => {
                      const href = link.slug.startsWith('/') ? link.slug : `/projects/${link.slug}`;
                      return (
                        <Link
                          key={link.label}
                          href={href}
                          className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11.5px] font-semibold transition-colors ${accent.pill}`}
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
        </Reveal>
      </section>

      {/* 5. APPROACH / PHILOSOPHY (Animated 2x2 Asymmetric Bento on #FFFFFF) */}
      <section id="approach" className="border-y border-[#eceae3] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <SectionEyebrow dot="#0d9488">How I build products</SectionEyebrow>
              <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                Great software is more than <span className="italic">working code.</span>
              </h2>
            </div>
            <p className="max-w-md text-[14.5px] leading-relaxed text-[#5f5e59]">
              It should look considered, feel intuitive, perform reliably and solve a meaningful problem — combining engineering, product thinking, and thoughtful design.
            </p>
          </div>
          </Reveal>

          <Reveal delay={100} variant="up">
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {approaches.map((item, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'md:col-span-7' : 'md:col-span-5';
              const palette = [
                { dot: '#0d9488', pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]' },
                { dot: '#db2777', pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]' },
                { dot: '#d97706', pill: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]' },
                { dot: '#2563eb', pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]' },
              ][idx % 4];

              return (
                <article
                  key={item.id}
                  className={`card-elevated flex flex-col justify-between overflow-hidden rounded-[26px] p-4 hover:-translate-y-0.5 sm:p-5 ${spanClass}`}
                >
                  <div>
                    <ApproachVisual index={idx} />

                    <div className="px-1 pt-5">
                      <h3 className="font-editorial flex items-center gap-2.5 text-[28px] leading-none text-[#111110]">
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: palette.dot }}
                          aria-hidden="true"
                        />
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-relaxed text-[#5f5e59]">
                        {item.body}
                      </p>

                      {item.bullet_points?.length > 0 && (
                        <ul className="mt-3.5 space-y-1.5">
                          {item.bullet_points.map((bp, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2 text-[13px] text-[#3b3a36]"
                            >
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full"
                                style={{ backgroundColor: palette.dot }}
                              />
                              {bp}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>

                  {item.tags?.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-1.5 px-1">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-3 py-1 text-[11.5px] font-medium ${palette.pill}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
          </Reveal>
        </div>
      </section>

      {/* 6. EXPERIENCE + IMPACT METRICS (3-Tier Animated Editorial Layout on #FFFFFF) */}
      <section id="experience" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionEyebrow dot="#0d9488">Experience</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Leading delivery, <span className="italic">hands-on</span>
            </h2>
          </div>
          <p className="max-w-sm text-[14.5px] leading-relaxed text-[#5f5e59]">
            Shipping commercial software end to end — from scalable web platforms to applied AI systems for global teams.
          </p>
        </div>
        </Reveal>

        {/* Tier 1: Full-Width Deep Teal-Obsidian Current Role Card + Animated Products Panel */}
        <Reveal delay={100} variant="scale">
        {currentRole && (
          <div className="mt-12 grid items-center gap-8 overflow-hidden rounded-[30px] border border-[#184040] bg-gradient-to-br from-[#0d2424] to-[#081718] p-7 text-white shadow-[0_2px_6px_rgba(17,17,16,0.12),0_26px_54px_-18px_rgba(8,23,24,0.48)] md:p-9 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0d9488] px-3.5 py-1 text-[11.5px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(13,148,136,0.65)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  {currentRole.start_date} – {currentRole.end_date}
                </span>
                <span className="text-[12.5px] font-medium text-teal-200/85">
                  Current role
                </span>
              </div>

              <h3 className="font-editorial mt-5 text-[36px] leading-[1.06] text-white md:text-[44px]">
                {currentRole.job_title}
              </h3>
              <p className="mt-2 text-[14px] text-[#b2cac9]">
                <span className="font-medium text-white/90">{currentRole.company_name}</span> ·{' '}
                {currentRole.location} · {currentRole.work_mode}
              </p>
              <p className="mt-4 max-w-xl text-[14.5px] leading-relaxed text-[#bed3d2]">
                {currentRole.summary}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(currentRole.scope_tags || []).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[12px] font-medium text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Right: Elevated White Products I Lead Panel */}
            <div className="lg:col-span-6">
              <div className="rounded-[22px] border border-white/15 bg-white p-5 text-[#111110] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.55)]">
                <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#f0eee8] pb-3">
                  <p className="text-[13px] font-semibold text-[#111110]">Products I lead</p>
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#0d2424] px-2.5 py-1 text-[10px] font-medium text-white">
                    <span className="flex -space-x-1">
                      {['#0d9488', '#db2777', '#2563eb', '#d97706'].map((bg, i) => (
                        <span
                          key={i}
                          className="h-3 w-3 rounded-full border border-[#0d2424]"
                          style={{ backgroundColor: bg }}
                        />
                      ))}
                    </span>
                    <span>Active ship</span>
                  </div>
                </div>

                <div className="space-y-2">
                  {(currentRole.linked_products || []).map((prod, idx) => {
                    const badges = [
                      'bg-[#f0fdfa] text-[#0f766e]',
                      'bg-[#fdf2f8] text-[#be185d]',
                      'bg-[#eff6ff] text-[#1d4ed8]',
                      'bg-[#fffbeb] text-[#b45309]',
                    ];
                    const badgeStyle = badges[idx % badges.length];
                    return (
                      <Link
                        key={prod.slug}
                        href={`/projects/${prod.slug}`}
                        className="exp-prod-row flex items-center justify-between gap-3 rounded-xl border border-[#f0eee8] px-3 py-2.5 transition-colors hover:border-[#0d9488]/45"
                        style={{ animationDelay: `${idx * 1.6}s` }}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-bold ${badgeStyle}`}
                          >
                            {prod.title.charAt(0).toUpperCase()}
                          </span>
                          <span className="truncate text-[13px] font-medium text-[#111110]">
                            {prod.title}
                          </span>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-700">
                          <span className="svc-live-pulse h-1.5 w-1.5 rounded-full bg-emerald-500" />
                          {prod.status}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tier 2: 4-Column Animated Impact Metrics Cards */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {impact_metrics.map((metric, idx) => {
            const linkColors = [
              'text-[#db2777]',
              'text-[#2563eb]',
              'text-[#0d9488]',
              'text-[#d97706]',
            ];
            const linkColor = linkColors[idx % linkColors.length];
            const projectLabel =
              projects.find((p) => p.slug === metric.linked_project_slug)?.title || 'View project';

            return (
              <Link
                key={metric.id}
                href={
                  metric.linked_project_slug
                    ? `/projects/${metric.linked_project_slug}`
                    : '/projects'
                }
                className="card-elevated group flex flex-col justify-between rounded-[24px] p-3.5 hover:-translate-y-1 sm:p-4"
              >
                <div>
                  <ExperienceMetricVisual index={idx} />
                  <div className="px-1 pt-4">
                    <p className="font-editorial text-[38px] leading-none text-[#111110]">
                      {metric.metric_value}
                    </p>
                    <p className="mt-1.5 text-[13px] font-semibold text-[#111110]">
                      {metric.metric_label}
                    </p>
                    <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">
                      {metric.detail}
                    </p>
                  </div>
                </div>

                <span
                  className={`mt-4 inline-flex items-center gap-1 px-1 pb-1 text-[12px] font-semibold ${linkColor}`}
                >
                  {projectLabel}
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            );
          })}
        </div>

        {/* Tier 3: 3-Column Earlier Roles Cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {earlierRoles.map((role, idx) => {
            const roleColors = [
              { dot: '#0d9488', ring: 'border-[#99f6e4]', text: 'text-[#0f766e]' },
              { dot: '#db2777', ring: 'border-[#fbcfe8]', text: 'text-[#be185d]' },
              { dot: '#d97706', ring: 'border-[#fde68a]', text: 'text-[#b45309]' },
            ];
            const rc = roleColors[idx % roleColors.length];

            return (
              <div
                key={role.id}
                className="card-elevated rounded-[22px] p-6 hover:-translate-y-0.5"
              >
                <p className="flex items-center gap-2 text-[12px] text-[#7c7a72]">
                  <span
                    className={`flex h-4 w-4 items-center justify-center rounded-full border ${rc.ring}`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: rc.dot }}
                    />
                  </span>
                  {role.start_date} – {role.end_date}
                </p>
                <h4 className="font-editorial mt-3 text-[24px] leading-tight text-[#111110]">
                  {role.job_title}
                </h4>
                <p className="mt-1 text-[13.5px] text-[#5f5e59]">{role.company_name}</p>
                <Link
                  href="/experience"
                  className={`mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold transition-opacity hover:opacity-75 ${rc.text}`}
                >
                  What I did
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            );
          })}
        </div>

        <div className="mt-7">
          <Link
            href="/experience"
            className="group inline-flex items-center gap-2 border-b border-[#111110] pb-1 text-[13.5px] font-semibold text-[#111110] transition-opacity hover:opacity-75"
          >
            Full experience and responsibilities
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
        </Reveal>
      </section>

      {/* 7. OPEN-SOURCE ENGINEERING — TEMPORARILY HIDDEN (remove `false &&` below to restore) */}
      {false && openSourceProjects.length > 0 && activeOs && (
        <section id="open-source" className="border-y border-[#eceae3] bg-white py-20 md:py-24">
          <Reveal>
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <SectionEyebrow dot="#db2777">Open-source engineering</SectionEyebrow>
                <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                  Engineering, <span className="italic">in the open</span>
                </h2>
              </div>
              <p className="max-w-md text-[14.5px] leading-relaxed text-[#5f5e59]">
                Self-hostable tools and engineering starters with public code: AI reliability, RBAC security, concurrency, and resilient background jobs.
              </p>
            </div>

            {(() => {
              const osAccents = [
                {
                  hex: '#db2777',
                  darkCard: 'border-[#3b1c2e] from-[#1c1118] to-[#120b10]',
                  btn: 'bg-[#db2777] hover:bg-[#be185d] text-white shadow-[0_8px_20px_-6px_rgba(219,39,119,0.55)]',
                  arrowBg: 'bg-[#db2777] text-white',
                  check: 'bg-[#fdf2f8] text-[#db2777] ring-[#fbcfe8]',
                  pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]',
                },
                {
                  hex: '#2563eb',
                  darkCard: 'border-[#1e2d4f] from-[#111827] to-[#0b101b]',
                  btn: 'bg-[#2563eb] hover:bg-[#1d4ed8] text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.55)]',
                  arrowBg: 'bg-[#2563eb] text-white',
                  check: 'bg-[#eff6ff] text-[#2563eb] ring-[#bfdbfe]',
                  pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]',
                },
                {
                  hex: '#0d9488',
                  darkCard: 'border-[#184040] from-[#0d2424] to-[#081718]',
                  btn: 'bg-[#0d9488] hover:bg-[#0f766e] text-white shadow-[0_8px_20px_-6px_rgba(13,148,136,0.55)]',
                  arrowBg: 'bg-[#0d9488] text-white',
                  check: 'bg-[#f0fdfa] text-[#0d9488] ring-[#99f6e4]',
                  pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]',
                },
                {
                  hex: '#d97706',
                  darkCard: 'border-[#3e2b14] from-[#1d150c] to-[#120d07]',
                  btn: 'bg-[#d97706] hover:bg-[#b45309] text-white shadow-[0_8px_20px_-6px_rgba(217,119,6,0.55)]',
                  arrowBg: 'bg-[#d97706] text-white',
                  check: 'bg-[#fffbeb] text-[#d97706] ring-[#fde68a]',
                  pill: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]',
                },
                {
                  hex: '#e11d48',
                  darkCard: 'border-[#352028] from-[#1c1317] to-[#120c0f]',
                  btn: 'bg-[#e11d48] hover:bg-[#be123c] text-white shadow-[0_8px_20px_-6px_rgba(225,29,72,0.55)]',
                  arrowBg: 'bg-[#e11d48] text-white',
                  check: 'bg-[#fff1f2] text-[#e11d48] ring-[#fecdd3]',
                  pill: 'border-[#fecdd3] bg-[#fff1f2] text-[#be123c]',
                },
              ];
              const ac = osAccents[activeOsIdx % osAccents.length];

              return (
                <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-12">
                  {/* Left: Vertical Selectable Stack */}
                  <div className="flex flex-col gap-3 lg:col-span-4">
                    {openSourceProjects.map((os, idx) => {
                      const isSelected = idx === activeOsIdx;
                      const itemAccent = osAccents[idx % osAccents.length];
                      return (
                        <button
                          key={os.id}
                          type="button"
                          onClick={() => setActiveOsIdx(idx)}
                          className={`group flex w-full items-center justify-between gap-4 rounded-[20px] border p-4.5 text-left transition-all duration-200 ${
                            isSelected
                              ? `bg-gradient-to-br text-white shadow-[0_18px_36px_-18px_rgba(17,17,16,0.45)] ${itemAccent.darkCard}`
                              : 'card-elevated border-[#e7e5df] bg-white text-[#111110] hover:-translate-y-0.5'
                          }`}
                        >
                          <div className="min-w-0">
                            <p
                              className={`text-[15.5px] font-semibold tracking-tight ${
                                isSelected ? 'text-white' : 'text-[#111110]'
                              }`}
                            >
                              {os.title}
                            </p>
                            <p
                              className={`mt-1 line-clamp-2 text-[12px] leading-snug ${
                                isSelected ? 'text-white/70' : 'text-[#6c6a63]'
                              }`}
                            >
                              {os.tagline || os.problem_headline}
                            </p>
                          </div>

                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-200 ${
                              isSelected
                                ? itemAccent.arrowBg
                                : 'bg-[#f4f3ef] text-[#6c6a63] group-hover:translate-x-0.5 group-hover:text-[#111110]'
                            }`}
                          >
                            <ArrowRight className="h-3.5 w-3.5" />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Right: Wide Animated Detail Panel */}
                  <div className="lg:col-span-8">
                    <div
                      key={activeOs.id}
                      className="os-panel-enter card-elevated flex h-full flex-col justify-center rounded-[28px] p-6 md:p-8"
                    >
                      <div className="grid items-center gap-7 md:grid-cols-12">
                        {/* Mockup Stage */}
                        <div className="md:col-span-6">
                          <Link
                            href={`/projects/${activeOs.slug}`}
                            className="group block overflow-hidden rounded-[20px] shadow-[0_14px_34px_-22px_rgba(17,17,16,0.22)]"
                          >
                            <DeviceShowcase
                              title={activeOs.title}
                              coverImage={activeOs.cover_image_url}
                              size="compact"
                              dotColor={ac.hex}
                              framed
                            />
                          </Link>
                        </div>

                        {/* Details & Actions */}
                        <div className="md:col-span-6">
                          <h3 className="font-editorial text-[34px] leading-none text-[#111110]">
                            {activeOs.title}
                          </h3>
                          <p className="mt-2.5 text-[13.5px] leading-relaxed text-[#5f5e59]">
                            {activeOs.problem_headline}
                          </p>

                          <ul className="mt-4 space-y-2.5">
                            {(activeOs.highlights || []).slice(0, 4).map((h, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-[12.5px] leading-snug text-[#2c2b28]"
                              >
                                <span
                                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ring-1 ${ac.check}`}
                                >
                                  <Check className="h-2.5 w-2.5" />
                                </span>
                                <span>{h}</span>
                              </li>
                            ))}
                          </ul>

                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {(activeOs.tech_stack || []).slice(0, 4).map((t) => (
                              <span
                                key={t}
                                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${ac.pill}`}
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6 flex flex-wrap items-center gap-2.5">
                            <Link
                              href={`/projects/${activeOs.slug}`}
                              className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[12.5px] font-semibold transition-colors ${ac.btn}`}
                            >
                              Case study
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                            {activeOs.github_url && (
                              <a
                                href={activeOs.github_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 rounded-full bg-[#141518] px-4.5 py-2.5 text-[12.5px] font-semibold text-white transition-colors hover:bg-[#2a2c32]"
                              >
                                <Github className="h-3.5 w-3.5" />
                                GitHub
                              </a>
                            )}
                            {activeOs.demo_url && (
                              <Link
                                href={activeOs.demo_url.replace('https://irfanhasan.xyz', '') || `/projects/${activeOs.slug}`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#dbd8cf] bg-white px-4 py-2 text-[12.5px] font-medium text-[#111110] transition-colors hover:border-[#111110]"
                              >
                                Live demo
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}

            <p className="mt-8 text-center text-[12.5px] text-[#7c7a72]">
              These are open-source engineering demonstrations, separate from the commercial client work above.{' '}
              <a
                href={settings.github_url}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-[#111110] underline underline-offset-4 hover:opacity-75"
              >
                github.com/ridoytech
              </a>
            </p>
          </div>
          </Reveal>
        </section>
      )}

      {/* 8. TESTIMONIALS (Interactive Carousel + Selector) */}
      {testimonials.length > 0 && activeTestimonial && (
        <section id="testimonials" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
          <Reveal>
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
          </Reveal>
        </section>
      )}

      {/* 9. SKILLS — Elevated 6-Row Matrix on #FFFFFF */}
      <section id="stack" className="border-y border-[#eceae3] bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <SectionEyebrow dot="#2563eb">Skills</SectionEyebrow>
              <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
                What I <span className="italic">work with</span>
              </h2>
            </div>
            <p className="max-w-sm text-[14.5px] leading-relaxed text-[#5f5e59]">
              TypeScript, React, Next.js and Node.js are my core stack, with NestJS, PostgreSQL and applied AI workflows on top.
            </p>
          </div>
          </Reveal>

          <Reveal delay={100} variant="up">
          <div className="card-elevated mt-12 overflow-hidden rounded-[28px] divide-y divide-[#eceae3]">
            {skill_categories.map((cat, idx) => {
              const rowAccents = [
                { dot: '#06b6d4', pill: 'border-[#a5f3fc] bg-[#ecfeff] text-[#0e7490]' },
                { dot: '#db2777', pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]' },
                { dot: '#2563eb', pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]' },
                { dot: '#0d9488', pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]' },
                { dot: '#d97706', pill: 'border-[#fde68a] bg-[#fffbeb] text-[#b45309]' },
                { dot: '#e11d48', pill: 'border-[#fecdd3] bg-[#fff1f2] text-[#be123c]' },
              ];
              const ra = rowAccents[idx % rowAccents.length];

              return (
                <div
                  key={cat.id}
                  className="grid gap-4 px-6 py-5 transition-colors hover:bg-[#fafaf8] md:grid-cols-12 md:items-start md:px-8 md:py-6"
                >
                  <h3 className="flex items-center gap-2.5 pt-1 text-[15px] font-semibold text-[#111110] md:col-span-3">
                    <span
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: ra.dot }}
                      aria-hidden="true"
                    />
                    {cat.name}
                  </h3>

                  <div className="md:col-span-9">
                    <div className="flex flex-wrap items-center gap-2">
                      {(cat.primary_skills || []).map((sk) => (
                        <span
                          key={sk}
                          className={`rounded-full border px-3.5 py-1 text-[12.5px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 ${ra.pill}`}
                        >
                          {sk}
                        </span>
                      ))}
                    </div>

                    {(cat.secondary_skills || []).length > 0 && (
                      <p className="mt-2.5 text-[12.5px] leading-relaxed text-[#6c6a63]">
                        {(cat.secondary_skills || []).join('  ·  ')}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-7">
            <Link
              href="/experience"
              className="group inline-flex items-center gap-2 border-b border-[#111110] pb-1 text-[13.5px] font-semibold text-[#111110] transition-opacity hover:opacity-75"
            >
              All skills, with the projects that use them
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
          </Reveal>
        </div>
      </section>

      {/* 10. BLOG / ENGINEERING NOTES */}
      <section id="notes" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <SectionEyebrow dot="#db2777">From the blog</SectionEyebrow>
            <h2 className="font-editorial mt-4 text-[44px] leading-[1.03] text-[#111110] md:text-[54px]">
              Engineering <span className="italic">notes</span>
            </h2>
          </div>
          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 border-b border-[#111110] pb-1 text-[13.5px] font-semibold text-[#111110] transition-opacity hover:opacity-75"
          >
            All posts
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {homePosts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 90} variant="up" className="h-full">
              <BlogCard post={post} headingLevel="h3" />
            </Reveal>
          ))}
        </div>
      </section>

      {/* 11. RESEARCH — TEMPORARILY HIDDEN (remove `false && (` and closing `)}` below to restore) */}
      {false && (
      <section id="research" className="border-y border-[#e7e5df] bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <Reveal>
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
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {research_items.slice(0, 3).map((item, idx) => (
              <Reveal key={item.id} delay={idx * 80} variant="up">
              <div
                className="card-elevated h-full rounded-2xl p-5"
              >
                <p className="text-[14.5px] font-semibold text-[#111110]">{item.title}</p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#5f5e59]">
                  {item.description}
                </p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      )}

      {/* 12. CONTACT CTA */}
      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        <Reveal variant="scale">
        <div className="card-elevated grid gap-10 rounded-[32px] p-8 md:grid-cols-2 md:p-12">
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
              {settings.linkedin_url && (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-4 py-2 text-[13px] font-medium text-[#111110] hover:border-[#111110]"
                >
                  <Linkedin className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
              {settings.github_url && (
                <a
                  href={settings.github_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-4 py-2 text-[13px] font-medium text-[#111110] hover:border-[#111110]"
                >
                  <Github className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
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
        </Reveal>
      </section>
    </div>
  );
}
