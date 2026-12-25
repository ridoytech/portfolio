'use client';

import Link from 'next/link';
import {
  ArrowRight,
  AudioLines,
  Code2,
  Cpu,
  Layers,
  Play,
  Sparkles,
  Plus,
} from 'lucide-react';
import type { SiteSettings, HeroStat } from '@/lib/types';

export default function HeroSection({
  settings,
  stats,
}: {
  settings: SiteSettings;
  stats: HeroStat[];
}) {
  const taglineLines = (settings.hero_bottom_tagline || 'Less noise.\nMore craft.').split('\n');

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#fafaf8] pb-0 pt-10 md:pt-14"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Rotating Stamp Badge (Right side, like Mindly reference) */}
        <div className="pointer-events-none absolute right-6 top-16 hidden lg:block xl:right-20">
          <div className="relative flex h-28 w-28 items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="animate-spin-slow h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="badgeCirclePath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#5f5e59"
                fontSize="8.6"
                fontWeight="500"
                letterSpacing="2.4"
              >
                <textPath href="#badgeCirclePath">
                  {(settings.hero_badge_text || 'AVAILABLE FOR WORK • IRFAN HASAN • ').toUpperCase()}
                </textPath>
              </text>
            </svg>
            <Sparkles className="absolute h-5 w-5 text-[#111110]" />
          </div>
        </div>

        {/* Center Editorial Headline & CTAs */}
        <div className="relative z-20 mx-auto max-w-3xl text-center">
          <h1 className="font-editorial text-[54px] font-normal leading-[0.98] tracking-[-0.025em] text-[#111110] sm:text-[72px] md:text-[86px]">
            <span className="block">{settings.hero_title_line1}</span>
            <span className="block italic text-[#1a1a18]">{settings.hero_title_line2}</span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-[15.5px] leading-relaxed text-[#5f5e59] md:text-[17px]">
            {settings.hero_subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={settings.hero_primary_cta_href || '#projects'}
              className="inline-flex items-center gap-2 rounded-full bg-[#111110] px-7 py-3.5 text-[14px] font-medium text-white shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-[#2a2a28]"
            >
              {settings.hero_primary_cta_label || 'See my work'}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={settings.hero_secondary_cta_href || '#contact'}
              className="inline-flex items-center gap-2 rounded-full border border-[#e7e5df] bg-white px-7 py-3.5 text-[14px] font-medium text-[#111110] transition-colors hover:border-[#d3d0c7] hover:bg-[#f7f6f2]"
            >
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#111110] text-white">
                <Play className="ml-0.5 h-2.5 w-2.5 fill-current" />
              </span>
              {settings.hero_secondary_cta_label || 'Book a call'}
            </Link>
          </div>
        </div>

        {/* Centerpiece Composition: Floating Side Cards + Curved Lines + Portrait + Orbiting Glass Arc */}
        <div className="relative mx-auto mt-6 min-h-[380px] max-w-6xl sm:min-h-[430px] md:mt-2 md:min-h-[490px]">
          {/* Delicate SVG Connector Curves (Desktop) */}
          <svg
            viewBox="0 0 1100 480"
            fill="none"
            className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full md:block"
            aria-hidden="true"
          >
            <path
              d="M 165 165 C 180 280, 270 305, 365 280"
              stroke="#dcd9d0"
              strokeWidth="1.2"
              fill="none"
            />
            <path
              d="M 935 190 C 905 295, 815 315, 725 290"
              stroke="#dcd9d0"
              strokeWidth="1.2"
              fill="none"
            />
          </svg>

          {/* Left Tilted Floating White Card */}
          <div className="animate-float-gentle absolute left-0 top-6 z-20 hidden w-[210px] -rotate-[8deg] rounded-[24px] border border-[#eceae4] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(17,17,16,0.16)] md:block lg:left-4 lg:w-[225px]">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f3ef] text-[#111110]">
              <AudioLines className="h-5 w-5" />
            </div>
            <p className="text-[14px] font-semibold leading-snug text-[#111110]">
              {settings.hero_left_card_title}
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#6b6a64]">
              {settings.hero_left_card_subtitle}
            </p>
          </div>

          {/* Right Tilted Floating White Card */}
          <div
            className="animate-float-gentle absolute right-0 top-10 z-20 hidden w-[210px] rotate-[7deg] rounded-[24px] border border-[#eceae4] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(17,17,16,0.16)] md:block lg:right-4 lg:w-[225px]"
            style={{ animationDelay: '1.2s' }}
          >
            <div className="mb-3 flex items-center -space-x-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#111110] text-[10px] font-semibold text-white">
                NX
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#e4e2dc] text-[10px] font-semibold text-[#111110]">
                NJ
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#d9f99d] text-[10px] font-semibold text-[#111110]">
                PG
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-[#f2f1ed] text-[#111110]">
                <Plus className="h-3.5 w-3.5" />
              </span>
            </div>
            <p className="text-[14px] font-semibold leading-snug text-[#111110]">
              {settings.hero_right_card_title}
            </p>
            <p className="mt-1.5 text-[12px] leading-relaxed text-[#6b6a64]">
              {settings.hero_right_card_subtitle}
            </p>
          </div>

          {/* Bottom-Left Social Proof */}
          <div className="absolute bottom-8 left-0 z-20 hidden max-w-[195px] md:block lg:left-2">
            <span className="mb-2.5 block h-px w-6 bg-[#d6d3cb]" />
            <p className="text-[12px] leading-relaxed text-[#5f5e59]">
              {settings.hero_social_proof}
            </p>
            <div className="mt-3 flex items-center -space-x-1.5">
              {['TA', 'SJ', 'RK', 'MN'].map((init, i) => (
                <span
                  key={init}
                  className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#fafaf8] text-[9.5px] font-semibold ${
                    i % 2 === 0
                      ? 'bg-[#1f1f1d] text-white'
                      : 'bg-[#d9d6cf] text-[#111110]'
                  }`}
                >
                  {init}
                </span>
              ))}
              <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#fafaf8] bg-white text-[#111110] shadow-xs">
                <Plus className="h-3 w-3" />
              </span>
            </div>
          </div>

          {/* Bottom-Right Minimal Tagline */}
          <div className="absolute bottom-10 right-0 z-20 hidden text-left md:block lg:right-4">
            <Sparkles className="mb-2.5 h-5 w-5 text-[#111110]" />
            <div className="flex items-start gap-2.5">
              <span className="mt-2.5 block h-px w-5 bg-[#d6d3cb]" />
              <p className="text-[12.5px] font-medium leading-snug text-[#5f5e59]">
                {taglineLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Central Monochrome Portrait Blended onto #fafaf8 */}
          <div className="pointer-events-none relative mx-auto flex h-[380px] w-full max-w-[780px] items-end justify-center sm:h-[430px] md:h-[490px]">
            {/* Soft radial glow halo behind head */}
            <div
              className="absolute bottom-10 h-64 w-64 rounded-full bg-white/80 blur-3xl md:h-80 md:w-80"
              aria-hidden="true"
            />

            {/* Back subtle monochrome orbit depth plates */}
            <div
              className="glass-orbit-card absolute bottom-28 left-[14%] hidden h-24 w-32 -rotate-[12deg] rounded-2xl opacity-55 sm:block"
              style={{
                background:
                  'linear-gradient(140deg, rgba(22,22,20,0.16), rgba(255,255,255,0.65))',
              }}
              aria-hidden="true"
            />
            <div
              className="glass-orbit-card absolute bottom-24 right-[14%] hidden h-24 w-32 rotate-[12deg] rounded-2xl opacity-60 sm:block"
              style={{
                background:
                  'linear-gradient(140deg, rgba(22,22,20,0.22), rgba(255,255,255,0.6))',
              }}
              aria-hidden="true"
            />

            {/* User's Actual B&W Portrait — seamlessly blended with mix-blend-multiply */}
            <img
              src={settings.portrait_url || '/images/irfan-portrait.png'}
              alt={`${settings.owner_name} portrait`}
              className="relative z-10 h-full max-h-[470px] w-auto object-contain object-bottom mix-blend-multiply [filter:contrast(1.04)]"
            />

            {/* Orbiting Frosted Glass Cards Around Portrait (Mindly Reference signature!) */}
            <div className="glass-orbit-card absolute bottom-[44%] left-[12%] z-20 hidden w-[176px] -rotate-[9deg] rounded-2xl px-4 py-3 sm:left-[18%] sm:block md:left-[20%]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#d9f99d] text-[#111110]">
                  <Cpu className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[12.5px] font-semibold leading-tight text-[#111110]">
                    Applied AI
                  </p>
                  <p className="text-[10.5px] text-[#5f5e59]">
                    RAG & grounded agents
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-orbit-card absolute bottom-[22%] left-[8%] z-20 hidden w-[192px] -rotate-[4deg] rounded-2xl px-4 py-3.5 sm:left-[16%] sm:block md:left-[21%]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#ddd6fe] text-[#111110]">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-[#111110]">
                    Full-Stack
                  </p>
                  <p className="text-[11px] text-[#5f5e59]">
                    Next.js + NestJS + Postgres
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-orbit-card absolute bottom-[30%] right-[8%] z-20 hidden w-[178px] rotate-[6deg] rounded-2xl px-4 py-3.5 sm:right-[15%] sm:block md:right-[19%]">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#fed7aa] text-[#111110]">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-[#111110]">
                    Architecture
                  </p>
                  <p className="text-[11px] text-[#5f5e59]">
                    Ideas turned into systems
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Bottom Hairline Stat Bar (mirrors toukirahmedrony.com key facts inside Mindly aesthetic) */}
      <div className="border-y border-[#e7e5df] bg-white/80 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#e7e5df] px-5 md:grid-cols-4 md:px-8">
          {stats.slice(0, 4).map((stat) => (
            <div key={stat.id} className="px-4 py-6 text-center md:px-6 md:py-7">
              <p className="font-editorial text-[34px] leading-none text-[#111110] md:text-[40px]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[12.5px] text-[#5f5e59]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
