'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  MousePointer2,
  Phone,
  Send,
} from 'lucide-react';
import Reveal from './Reveal';
import type { SiteSettings, ExperienceItem } from '@/lib/types';

function cleanHandle(url: string, fallback: string) {
  if (!url) return fallback;
  return url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
}

export default function ContactPageClient({
  settings,
  currentRole,
}: {
  settings: SiteSettings;
  currentRole?: ExperienceItem | null;
}) {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const waDigits = (settings.whatsapp || settings.phone || '').replace(/[^\d]/g, '');
  const telDigits = (settings.phone || '').replace(/[^\d+]/g, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(settings.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error('Failed');
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const channels = [
    ...(settings.linkedin_url
      ? [
          {
            label: 'LinkedIn',
            value: cleanHandle(settings.linkedin_url, ''),
            hint: 'Best for roles & partnerships',
            cta: 'Open profile',
            href: settings.linkedin_url,
            icon: Linkedin,
            box: 'border-[#bfdbfe] bg-[#eff6ff] text-[#2563eb]',
            link: 'text-[#1d4ed8]',
          },
        ]
      : []),
    {
      label: 'WhatsApp',
      value: settings.phone || settings.whatsapp,
      hint: 'Quickest for a short chat',
      cta: 'Message me',
      href: waDigits ? `https://wa.me/${waDigits}` : '#message',
      icon: MessageCircle,
      box: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0d9488]',
      link: 'text-[#0f766e]',
    },
    {
      label: 'Phone',
      value: settings.phone,
      hint: 'Direct mobile line',
      cta: 'Call now',
      href: telDigits ? `tel:${telDigits}` : '#message',
      icon: Phone,
      box: 'border-[#fed7aa] bg-[#fff7ed] text-[#ea580c]',
      link: 'text-[#c2410c]',
    },
    {
      label: 'GitHub',
      value: cleanHandle(settings.github_url, 'github.com/ridoytech'),
      hint: 'Code, starters & experiments',
      cta: 'See my code',
      href: settings.github_url || 'https://github.com/ridoytech',
      icon: Github,
      box: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#db2777]',
      link: 'text-[#be185d]',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="hero-enter flex items-center gap-2 text-[12.5px] text-[#7c7a72]">
        <Link href="/" className="transition-colors hover:text-[#111110]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5 text-[#b5b2a8]" />
        <span className="font-semibold text-[#111110]">Contact</span>
      </nav>

      {/* Editorial Heading */}
      <header className="hero-enter mt-9 max-w-2xl" style={{ animationDelay: '70ms' }}>
        <p className="inline-flex items-center gap-2 text-[12.5px] font-semibold tracking-tight text-[#0f766e]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0d9488]" aria-hidden="true" />
          Get in touch
        </p>
        <h1 className="font-editorial mt-2 text-[58px] leading-[0.98] tracking-[-0.02em] text-[#111110] md:text-[74px]">
          Contact<span className="text-[#0d9488]">.</span>
        </h1>
        <p className="mt-5 text-[16px] leading-[1.68] text-[#4c4b46]">
          Reach out about software development projects, Next.js &amp; NestJS web applications, PostgreSQL work, or engineering collaborations. Email works best; WhatsApp and phone are always open too.
        </p>
        <p className="mt-3 text-[15px] leading-[1.65] text-[#6a6861]">
          Currently working as a Junior Software Developer at{' '}
          <a
            href="https://setstech.co.uk/"
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-[#0f766e] underline decoration-[#99f6e4] underline-offset-4 transition-colors hover:text-[#111110]"
          >
            SETS Tech
          </a>
          . {settings.availability_text}.
        </p>
      </header>

      {/* Main Split Dark Teal-Obsidian Email Card */}
      <Reveal delay={100} variant="scale">
        <section className="relative mt-14 overflow-hidden rounded-[30px] border border-[#184040] bg-gradient-to-br from-[#0d2424] via-[#0b1e20] to-[#081718] p-7 text-white shadow-[0_2px_6px_rgba(17,17,16,0.12),0_28px_56px_-20px_rgba(8,23,24,0.5)] md:p-10 lg:p-11">
          {/* Subtle ambient radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#0d9488]/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-[#2563eb]/15 blur-3xl"
          />

          <div className="relative grid items-center gap-9 lg:grid-cols-12">
            {/* Left: Email & Actions */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0d9488] text-white shadow-[0_8px_20px_-6px_rgba(13,148,136,0.65)]">
                  <Mail className="h-4 w-4" />
                </span>
                <p className="text-[12.5px] font-medium text-teal-100/90">
                  Email · Usually replies within 24 hours
                </p>
              </div>

              <a
                href={`mailto:${settings.email}`}
                className="font-editorial mt-5 block break-all text-[34px] leading-[1.08] tracking-[-0.01em] text-white transition-opacity hover:opacity-85 sm:text-[42px]"
              >
                {settings.email}
              </a>

              <div className="mt-5 flex flex-wrap gap-2">
                {['Full-stack builds', 'Applied AI & RAG', 'Engineering roles'].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/15 bg-white/8 px-3.5 py-1 text-[11.5px] font-medium text-teal-50/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0d9488] px-5 py-2.5 text-[13.5px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(13,148,136,0.75)] transition-colors hover:bg-[#0f766e]"
                >
                  <Mail className="h-4 w-4" />
                  Email me
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-white/12"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-teal-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-teal-200/80" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right: Floating Animated Compose Window */}
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[22px] border border-white/15 bg-white p-5 text-[#111110] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.45)] sm:p-6">
                {/* Window Chrome */}
                <div className="flex items-center gap-2 border-b border-[#eceae3] pb-3.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e5e3dc]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e5e3dc]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e5e3dc]" />
                  <span className="ml-2 text-[11.5px] font-medium text-[#7c7a72]">
                    New message
                  </span>
                </div>

                {/* To / Subject Rows */}
                <div className="divide-y divide-[#f0eee8] text-[12.5px]">
                  <div className="flex items-center gap-4 py-3">
                    <span className="w-12 shrink-0 text-[#8e8c84]">To</span>
                    <span className="truncate font-semibold text-[#111110]">{settings.email}</span>
                  </div>
                  <div className="flex items-center gap-4 py-3">
                    <span className="w-12 shrink-0 text-[#8e8c84]">Subject</span>
                    <span className="truncate font-semibold text-[#111110]">
                      Full-Stack / Applied AI project
                    </span>
                  </div>
                </div>

                {/* Body Skeleton */}
                <div className="mt-4 space-y-2.5 pb-6">
                  <div className="h-2.5 w-full rounded-full bg-[#f0eee8]" />
                  <div className="h-2.5 w-4/5 rounded-full bg-[#f0eee8]" />
                  <div className="h-2.5 w-3/5 rounded-full bg-[#f4f2ec]" />
                </div>

                {/* Animated Send Action + Sent Pill */}
                <div className="relative flex items-center justify-between pt-2">
                  <div className="relative inline-flex items-center">
                    <span className="contact-send-btn inline-flex items-center gap-1.5 rounded-xl bg-[#0d9488] px-4 py-2 text-[12.5px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(13,148,136,0.65)]">
                      <Send className="h-3.5 w-3.5" />
                      Send
                    </span>
                    <MousePointer2
                      aria-hidden="true"
                      className="contact-cursor pointer-events-none absolute -bottom-3 -right-3 h-5 w-5 fill-white text-[#111110] drop-shadow-sm"
                    />
                  </div>

                  <span className="contact-sent-badge inline-flex items-center gap-1.5 rounded-full border border-[#99f6e4] bg-[#f0fdfa] px-3 py-1 text-[11.5px] font-semibold text-[#0f766e]">
                    <Check className="h-3 w-3" />
                    Sent
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Elevated Channel Cards (3-col when LinkedIn is hidden, 4-col when enabled) */}
      <section
        className={`mt-7 grid gap-5 sm:grid-cols-2 ${
          channels.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
        }`}
      >
        {channels.map((ch, idx) => {
          const Icon = ch.icon;
          const isExternal = ch.href.startsWith('http');
          return (
            <Reveal key={ch.label} delay={idx * 70} variant="up" className="h-full">
              <a
                href={ch.href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noreferrer' : undefined}
                className="card-elevated group flex h-full flex-col justify-between rounded-[24px] p-6 hover:-translate-y-1"
              >
                <div>
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${ch.box}`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="mt-5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8e8c84]">
                    {ch.label}
                  </p>
                  <p className="mt-1.5 break-words text-[15px] font-semibold leading-snug text-[#111110]">
                    {ch.value}
                  </p>
                  <p className="mt-1 text-[12.5px] text-[#6a6861]">{ch.hint}</p>
                </div>

                <span
                  className={`mt-6 inline-flex items-center gap-1 text-[12.5px] font-semibold transition-transform group-hover:translate-x-0.5 ${ch.link}`}
                >
                  {ch.cta}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </a>
            </Reveal>
          );
        })}
      </section>

      {/* "Where I can work" Elevated Strip */}
      <Reveal delay={90} variant="up">
        <section className="card-elevated mt-7 rounded-[28px] p-7 md:p-9">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-9">
              <h2 className="font-editorial text-[32px] leading-none text-[#111110] md:text-[36px]">
                Where I can work
              </h2>

              <div className="mt-6 grid gap-6 sm:grid-cols-3">
                <div className="border-l-2 border-[#0d9488] pl-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8e8c84]">
                    Based in
                  </p>
                  <p className="mt-1.5 text-[14px] font-semibold text-[#111110]">
                    {settings.location}
                  </p>
                </div>

                <div className="border-l-2 border-[#2563eb] pl-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8e8c84]">
                    Open to
                  </p>
                  <p className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111110]">
                    Full-stack, Applied AI &amp; SaaS product engineering worldwide (remote or relocation).
                  </p>
                </div>

                <div className="border-l-2 border-[#db2777] pl-4">
                  <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#8e8c84]">
                    Currently
                  </p>
                  <p className="mt-1.5 text-[14px] font-semibold leading-snug text-[#111110]">
                    Junior Software Developer at{' '}
                    <a
                      href="https://setstech.co.uk/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-0.5 text-[#be185d] underline decoration-[#fbcfe8] underline-offset-4 hover:text-[#111110]"
                    >
                      {currentRole?.company_name || 'SETS Tech'}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-3">
              <a
                href="#message"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0d9488] px-5 py-3 text-[13.5px] font-semibold text-white shadow-[0_10px_22px_-8px_rgba(13,148,136,0.6)] transition-colors hover:bg-[#0f766e]"
              >
                <Send className="h-3.5 w-3.5" />
                Send a message
              </a>
              <Link
                href="/experience"
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#dcd9d0] bg-white px-5 py-3 text-[13.5px] font-semibold text-[#111110] transition-colors hover:border-[#111110]"
              >
                See my experience
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      {/* Direct On-Page Message Form (Wired to Supabase /api/contact) */}
      <Reveal delay={100} variant="up">
        <section id="message" className="card-elevated mt-7 scroll-mt-24 rounded-[28px] p-7 md:p-9">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.1em] text-[#0f766e]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0d9488]" />
                Quick note
              </p>
              <h2 className="font-editorial mt-2 text-[34px] leading-[1.06] text-[#111110]">
                Drop a direct message
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#5f5e59]">
                Prefer not to open an email client? Send a brief note here and it lands straight in my inbox.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 lg:col-span-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-[12px] font-medium text-[#5f5e59]">Your name</label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Alex Rahman"
                    className="mt-1.5 w-full rounded-xl border border-[#e3e0d8] bg-[#fafaf8] px-4 py-2.5 text-[14px] text-[#111110] outline-none transition-colors focus:border-[#0d9488] focus:bg-white"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-medium text-[#5f5e59]">Email address</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="alex@company.com"
                    className="mt-1.5 w-full rounded-xl border border-[#e3e0d8] bg-[#fafaf8] px-4 py-2.5 text-[14px] text-[#111110] outline-none transition-colors focus:border-[#0d9488] focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#5f5e59]">Subject</label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  placeholder="Next.js + NestJS platform / Applied AI inquiry"
                  className="mt-1.5 w-full rounded-xl border border-[#e3e0d8] bg-[#fafaf8] px-4 py-2.5 text-[14px] text-[#111110] outline-none transition-colors focus:border-[#0d9488] focus:bg-white"
                />
              </div>

              <div>
                <label className="text-[12px] font-medium text-[#5f5e59]">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell me a little about the project, timeline, or role..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-[#e3e0d8] bg-[#fafaf8] px-4 py-2.5 text-[14px] text-[#111110] outline-none transition-colors focus:border-[#0d9488] focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111110] px-7 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#2a2a28] disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending...' : 'Send message'}
                  <ArrowRight className="h-4 w-4" />
                </button>

                {status === 'sent' && (
                  <p className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f766e]">
                    <Check className="h-4 w-4" />
                    Message received — thank you! I&apos;ll reply soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-[13px] font-medium text-rose-700">
                    Could not send right now. Please email {settings.email} directly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
