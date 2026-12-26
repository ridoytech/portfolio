'use client';

import Link from 'next/link';
import { ArrowRight, AudioLines, Play, Plus } from 'lucide-react';
import OrbitRingHero from './OrbitRingHero';
import type { SiteSettings, HeroStat } from '@/lib/types';

export default function HeroSection({
  settings,
}: {
  settings: SiteSettings;
  stats?: HeroStat[];
}) {
  const taglineLines = (settings.hero_bottom_tagline || 'Less noise.\nMore craft.').split('\n');

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#ffffff] pt-5 md:pt-7"
    >
      <div className="relative mx-auto min-h-[710px] w-full max-w-[1800px] px-6 sm:min-h-[750px] md:px-10 lg:min-h-[800px] lg:px-16">
        {/* Delicate Curved SVG Connector Lines flowing cleanly from side cards into outer orbit ring */}
        <svg
          viewBox="0 0 1800 800"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-[2] hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          <path
            d="M 218 408 C 218 538, 370 572, 540 530"
            stroke="#d8d5cc"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M 1572 482 C 1510 600, 1345 618, 1185 574"
            stroke="#d8d5cc"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>

        {/* === RIGHT TOP: Rotating Circular Badge === */}
        <div
          className="hero-enter-scale pointer-events-none absolute right-[5%] top-[9%] z-20 hidden lg:block xl:right-[6%]"
          style={{ animationDelay: '380ms' }}
        >
          <div className="relative flex h-[112px] w-[112px] items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="animate-spin-slow h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="badgeCirclePath"
                  d="M 60, 60 m -41, 0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0"
                />
              </defs>
              <text fill="#464540" fontSize="8.8" fontWeight="500" letterSpacing="2.3">
                <textPath href="#badgeCirclePath">
                  {(settings.hero_badge_text || 'AVAILABLE FOR WORK • IRFAN HASAN • ').toUpperCase()}
                </textPath>
              </text>
            </svg>
            <svg
              viewBox="0 0 24 24"
              className="absolute h-5 w-5 text-[#111110]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          </div>
        </div>

        {/* === LEFT TOP: Tall Tilted White Card === */}
        <div
          className="hero-enter-scale absolute left-[4.5%] top-[23%] z-30 hidden lg:block xl:left-[6%]"
          style={{ animationDelay: '280ms' }}
        >
        <div className="animate-float-gentle flex min-h-[224px] w-[204px] -rotate-[8deg] flex-col justify-between rounded-[28px] border border-[#eeece6] bg-white p-6 shadow-[0_24px_54px_-24px_rgba(17,17,16,0.14)]">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f5f4f0] text-[#111110]">
            <AudioLines className="h-5 w-5" />
          </div>
          <div className="mt-5">
            <p className="text-[16px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_left_card_title}
            </p>
            <p className="mt-2 text-[12px] leading-[1.45] text-[#75736c]">
              {settings.hero_left_card_subtitle}
            </p>
          </div>
        </div>
        </div>

        {/* === RIGHT MID: Tall Tilted White Card === */}
        <div
          className="hero-enter-scale absolute right-[4.5%] top-[33%] z-30 hidden lg:block xl:right-[6%]"
          style={{ animationDelay: '360ms' }}
        >
        <div
          className="animate-float-gentle flex min-h-[224px] w-[204px] rotate-[7deg] flex-col justify-between rounded-[28px] border border-[#eeece6] bg-white p-6 shadow-[0_24px_54px_-24px_rgba(17,17,16,0.14)]"
          style={{ animationDelay: '1.1s' }}
        >
          <div className="flex items-center -space-x-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white p-1.5 shadow-xs">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" alt="Next.js" className="h-full w-full object-contain" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white p-1.5 shadow-xs">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg" alt="NestJS" className="h-full w-full object-contain" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-white p-1.5 shadow-xs">
              <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" className="h-full w-full object-contain" />
            </span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#f2f1ed] text-[#111110]">
              <Plus className="h-3.5 w-3.5" />
            </span>
          </div>
          <div className="mt-5">
            <p className="text-[16px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_right_card_title}
            </p>
            <p className="mt-2 text-[12px] leading-[1.45] text-[#75736c]">
              {settings.hero_right_card_subtitle}
            </p>
          </div>
        </div>
        </div>

        {/* === LEFT BOTTOM: Social Proof + Avatars === */}
        <div
          className="hero-enter absolute bottom-[9%] left-[4.5%] z-30 hidden max-w-[205px] lg:block xl:left-[6%]"
          style={{ animationDelay: '440ms' }}
        >
          <span className="mb-2.5 block h-px w-6 bg-[#d4d1c9]" />
          <p className="text-[12.5px] leading-[1.45] text-[#5f5e59]">
            {settings.hero_social_proof}
          </p>
          <div className="mt-3 flex items-center -space-x-1.5">
            {['TA', 'SJ', 'RK', 'MN'].map((init, i) => (
              <span
                key={init}
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-white text-[9.5px] font-semibold ${
                  i % 2 === 0 ? 'bg-[#1f1f1d] text-white' : 'bg-[#d9d6cf] text-[#111110]'
                }`}
              >
                {init}
              </span>
            ))}
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-white text-[#111110] shadow-xs">
              <Plus className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* === RIGHT BOTTOM: Sparkle + Tagline === */}
        <div
          className="hero-enter absolute bottom-[10%] right-[4.5%] z-30 hidden text-left lg:block xl:right-[6%]"
          style={{ animationDelay: '480ms' }}
        >
          <svg
            viewBox="0 0 24 24"
            className="mb-2.5 h-5 w-5 text-[#111110]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
          <div className="flex items-start gap-2.5">
            <span className="mt-2 block h-px w-6 bg-[#d4d1c9]" />
            <p className="text-[13px] font-medium leading-[1.35] text-[#5f5e59]">
              {taglineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* === CENTER TOP: Editorial Serif Headline, Subtitle & CTAs === */}
        <div className="relative z-20 mx-auto max-w-[780px] pt-2 text-center md:pt-4">
          <h1 className="font-editorial text-[54px] font-normal leading-[0.94] tracking-[-0.028em] text-[#111110] sm:text-[72px] md:text-[88px]">
            <span className="hero-enter block" style={{ animationDelay: '20ms' }}>
              {settings.hero_title_line1}
            </span>
            <span className="hero-enter block italic text-[#171715]" style={{ animationDelay: '100ms' }}>
              {settings.hero_title_line2}
            </span>
          </h1>

          <p
            className="hero-enter mx-auto mt-4 max-w-[540px] text-[15px] leading-[1.55] text-[#5f5e59] md:text-[16.5px]"
            style={{ animationDelay: '180ms' }}
          >
            {settings.hero_subtitle}
          </p>

          <div
            className="hero-enter mt-6 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: '250ms' }}
          >
            <Link
              href={settings.hero_primary_cta_href || '#projects'}
              className="inline-flex items-center gap-2 rounded-full bg-[#111110] px-7 py-3 text-[14px] font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#2a2a28]"
            >
              {settings.hero_primary_cta_label || 'See my work'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={settings.hero_secondary_cta_href || '#contact'}
              className="inline-flex items-center gap-2 rounded-full border border-[#e3e0d8] bg-white px-7 py-3 text-[14px] font-medium text-[#111110] transition-colors hover:border-[#cfccc2] hover:bg-[#f7f6f2]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#111110] text-white">
                <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
              </span>
              {settings.hero_secondary_cta_label || 'Book a call'}
            </Link>
          </div>
        </div>

        {/* === CENTER BOTTOM: True Curved Cubic-Bezier SVG Orbit Ring Around Untouched Portrait === */}
        <div className="hero-enter-scale" style={{ animationDelay: '200ms' }}>
          <OrbitRingHero
            portraitUrl={settings.portrait_url || '/images/irfan-portrait.png'}
            ownerName={settings.owner_name}
          />
        </div>
      </div>
    </section>
  );
}
