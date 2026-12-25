'use client';

import Link from 'next/link';
import {
  ArrowRight,
  AudioLines,
  Code2,
  Cpu,
  Layers,
  Play,
  Plus,
  Sparkles,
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
      className="relative overflow-hidden bg-[#fafaf8] pt-6 md:pt-8"
    >
      {/* Main Hero Canvas — tightly framed to match reference proportions */}
      <div className="relative mx-auto max-w-[1360px] px-5 md:px-8">
        {/* Delicate Full-Canvas SVG Connector Curves (Desktop) */}
        <svg
          viewBox="0 0 1360 720"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          {/* Left card bottom -> left orbit card */}
          <path
            d="M 192 382 C 192 505, 290 540, 415 508"
            stroke="#dcd9d0"
            strokeWidth="1.2"
            fill="none"
          />
          {/* Right card bottom -> right orbit card */}
          <path
            d="M 1168 430 C 1140 535, 1030 562, 920 525"
            stroke="#dcd9d0"
            strokeWidth="1.2"
            fill="none"
          />
        </svg>

        {/* Rotating Stamp Badge (Upper Right — aligned with headline axis) */}
        <div className="pointer-events-none absolute right-[5%] top-[6%] z-20 hidden lg:block xl:right-[8%]">
          <div className="relative flex h-[108px] w-[108px] items-center justify-center">
            <svg
              viewBox="0 0 120 120"
              className="animate-spin-slow h-full w-full"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="badgeCirclePath"
                  d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
                />
              </defs>
              <text
                fill="#4c4b46"
                fontSize="8.8"
                fontWeight="500"
                letterSpacing="2.3"
              >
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

        {/* Left Tall Tilted Floating White Card (aligned beside headline/CTAs) */}
        <div className="animate-float-gentle absolute left-[2.5%] top-[23%] z-30 hidden w-[192px] min-h-[212px] -rotate-[8deg] flex-col justify-between rounded-[26px] border border-[#eceae4] bg-white p-5 shadow-[0_24px_54px_-24px_rgba(17,17,16,0.16)] lg:flex xl:left-[5.5%]">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f4f3ef] text-[#111110]">
            <AudioLines className="h-5 w-5" />
          </div>
          <div className="mt-5">
            <p className="text-[15.5px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_left_card_title}
            </p>
            <p className="mt-2 text-[12px] leading-[1.45] text-[#73716a]">
              {settings.hero_left_card_subtitle}
            </p>
          </div>
        </div>

        {/* Right Tall Tilted Floating White Card (aligned slightly lower beside CTAs) */}
        <div
          className="animate-float-gentle absolute right-[2.5%] top-[30%] z-30 hidden w-[192px] min-h-[212px] rotate-[7deg] flex-col justify-between rounded-[26px] border border-[#eceae4] bg-white p-5 shadow-[0_24px_54px_-24px_rgba(17,17,16,0.16)] lg:flex xl:right-[5.5%]"
          style={{ animationDelay: '1.1s' }}
        >
          <div className="flex items-center -space-x-2">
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
          <div className="mt-5">
            <p className="text-[15.5px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_right_card_title}
            </p>
            <p className="mt-2 text-[12px] leading-[1.45] text-[#73716a]">
              {settings.hero_right_card_subtitle}
            </p>
          </div>
        </div>

        {/* Center Editorial Headline, Subtitle & CTAs */}
        <div className="relative z-20 mx-auto max-w-[700px] text-center">
          <h1 className="font-editorial text-[52px] font-normal leading-[0.94] tracking-[-0.028em] text-[#111110] sm:text-[68px] md:text-[84px]">
            <span className="block">{settings.hero_title_line1}</span>
            <span className="block italic text-[#181816]">{settings.hero_title_line2}</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[520px] text-[15px] leading-[1.55] text-[#5f5e59] md:text-[16.5px]">
            {settings.hero_subtitle}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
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

        {/* Centerpiece Stage: Cropped Dead-Center Portrait + True 3D Orbit Ring */}
        <div
          className="relative mx-auto mt-3 h-[330px] w-full max-w-[1160px] sm:h-[385px] md:-mt-3 md:h-[420px] lg:h-[440px]"
          style={{ perspective: '1200px' }}
        >
          {/* Bottom-Left Social Proof (Horizontally aligned with Bottom-Right tagline) */}
          <div className="absolute bottom-11 left-[1.5%] z-30 hidden max-w-[195px] lg:block xl:left-[3%]">
            <span className="mb-2.5 block h-px w-6 bg-[#d6d3cb]" />
            <p className="text-[12px] leading-[1.45] text-[#5f5e59]">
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

          {/* Bottom-Right Sparkle + Tagline */}
          <div className="absolute bottom-12 right-[1.5%] z-30 hidden text-left lg:block xl:right-[3%]">
            <svg
              viewBox="0 0 24 24"
              className="mb-2.5 h-5 w-5 text-[#111110]"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
            <div className="flex items-start gap-2.5">
              <span className="mt-2 block h-px w-5 bg-[#d6d3cb]" />
              <p className="text-[12.5px] font-medium leading-[1.35] text-[#5f5e59]">
                {taglineLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Central Orbit Stage (Locked dead-center around the cropped face) */}
          <div className="relative mx-auto flex h-full w-full max-w-[820px] items-end justify-center">
            {/* Soft radial halo behind head */}
            <div
              className="pointer-events-none absolute bottom-12 left-1/2 h-[300px] w-[360px] -translate-x-1/2 rounded-full bg-white/90 blur-3xl md:h-[360px] md:w-[440px]"
              aria-hidden="true"
            />

            {/* BACK RING PLATE — Far Left Faded */}
            <div
              className="pointer-events-none absolute bottom-[36%] left-[12%] z-[5] hidden h-[96px] w-[112px] rounded-[18px] border border-white/70 bg-gradient-to-br from-[#e7e5df]/60 to-white/25 backdrop-blur-md md:block"
              style={{ transform: 'rotateY(46deg) rotateZ(-8deg)' }}
              aria-hidden="true"
            />

            {/* BACK RING PLATE — Far Right Faded */}
            <div
              className="pointer-events-none absolute bottom-[40%] right-[12%] z-[5] hidden h-[96px] w-[112px] rounded-[18px] border border-white/70 bg-gradient-to-bl from-[#e5e3dc]/65 to-white/25 backdrop-blur-md md:block"
              style={{ transform: 'rotateY(-46deg) rotateZ(9deg)' }}
              aria-hidden="true"
            />

            {/* LEFT DARK MONOCHROME VISUAL CARD (Matches mountain visual card on Mindly ref) */}
            <div
              className="orbit-dark-card pointer-events-none absolute bottom-[17%] left-[2%] z-[12] hidden h-[108px] w-[126px] overflow-hidden rounded-[20px] bg-white sm:left-[4%] sm:block md:left-[5%]"
              style={{ transform: 'rotateY(36deg) rotateZ(-10deg) skewY(2deg)' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 160 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="mtnSky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#f3f3f1" />
                    <stop offset="100%" stopColor="#d4d4d0" />
                  </linearGradient>
                </defs>
                <rect width="160" height="120" fill="url(#mtnSky)" />
                <path d="M0 90 L38 42 L68 74 L98 34 L138 78 L160 58 L160 120 L0 120 Z" fill="#2d2d2a" opacity="0.88" />
                <path d="M0 102 L48 64 L82 94 L118 56 L160 92 L160 120 L0 120 Z" fill="#141413" />
                <path d="M98 34 L110 52 L92 50 L84 62 Z" fill="#e8e8e4" opacity="0.55" />
              </svg>
            </div>

            {/* RIGHT DARK MONOCHROME VISUAL CARD (Matches moon/planet card on Mindly ref) */}
            <div
              className="orbit-dark-card pointer-events-none absolute bottom-[16%] right-[4%] z-[12] hidden h-[106px] w-[128px] overflow-hidden rounded-[20px] bg-[#161615] sm:right-[6%] sm:block md:right-[7%]"
              style={{ transform: 'rotateY(-34deg) rotateZ(8deg) skewY(-2deg)' }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 160 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <radialGradient id="orbLight" cx="42%" cy="38%" r="55%">
                    <stop offset="0%" stopColor="#f0f0ec" />
                    <stop offset="48%" stopColor="#8a8984" />
                    <stop offset="100%" stopColor="#1d1d1b" />
                  </radialGradient>
                </defs>
                <rect width="160" height="120" fill="#121211" />
                <circle cx="28" cy="24" r="1.4" fill="#fff" opacity="0.7" />
                <circle cx="132" cy="18" r="1.2" fill="#fff" opacity="0.5" />
                <circle cx="122" cy="70" r="1" fill="#fff" opacity="0.4" />
                <circle cx="80" cy="96" r="56" fill="url(#orbLight)" />
              </svg>
            </div>

            {/* USER'S CROPPED B&W PORTRAIT — Large, Heroic, Dead-Centered, Seamless Blend */}
            <img
              src={settings.portrait_url || '/images/irfan-portrait.png'}
              alt={`${settings.owner_name} portrait`}
              className="pointer-events-none relative z-10 h-full max-h-[455px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
            />

            {/* FRONT-LEFT UPPER FROSTED CARD — Applied AI (Lime Badge, clear of face & glasses!) */}
            <div
              className="glass-orbit-card pointer-events-none absolute bottom-[52%] left-[5%] z-20 hidden w-[184px] rounded-[20px] px-4 py-3.5 sm:left-[7%] sm:block md:left-[9%]"
              style={{ transform: 'rotateY(20deg) rotateZ(-9deg)' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#d9f99d] text-[#111110]">
                  <Cpu className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold leading-tight text-[#111110]">
                    Applied AI
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-tight text-[#5f5e59]">
                    RAG &amp; grounded agents
                  </p>
                </div>
              </div>
            </div>

            {/* FRONT-LEFT LOWER FROSTED CARD — Full-Stack (Lavender Badge, crisp readable rim placement!) */}
            <div
              className="glass-orbit-card pointer-events-none absolute bottom-[22%] left-[12%] z-20 hidden w-[206px] rounded-[22px] px-4 py-3.5 sm:left-[14%] sm:block md:left-[14%]"
              style={{ transform: 'rotateY(12deg) rotateZ(-5deg)' }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ddd6fe] text-[#111110]">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[14.5px] font-semibold leading-tight text-[#111110]">
                    Full-Stack
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-[#5f5e59]">
                    Next.js, NestJS &amp; Postgres
                  </p>
                </div>
              </div>
            </div>

            {/* FRONT-RIGHT UPPER FROSTED CARD — Architecture (Amber Badge) */}
            <div
              className="glass-orbit-card pointer-events-none absolute bottom-[37%] right-[11%] z-20 hidden w-[190px] rounded-[20px] px-4 py-3.5 sm:right-[15%] sm:block md:right-[16%]"
              style={{ transform: 'rotateY(-20deg) rotateZ(6deg)' }}
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#fed7aa] text-[#111110]">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[13.5px] font-semibold leading-tight text-[#111110]">
                    Architecture
                  </p>
                  <p className="mt-0.5 text-[10.5px] leading-tight text-[#5f5e59]">
                    Ideas turned into systems
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Back-Right Rim Ghost Card for Full Arc */}
            <div
              className="pointer-events-none absolute bottom-[58%] right-[21%] z-[6] hidden h-[68px] w-[124px] rounded-[16px] border border-white/60 bg-white/45 backdrop-blur-sm md:block"
              style={{ transform: 'rotateY(-28deg) rotateZ(12deg)' }}
              aria-hidden="true"
            />
            {/* Subtle Back-Left Rim Ghost Card for Full Arc */}
            <div
              className="pointer-events-none absolute bottom-[62%] left-[24%] z-[6] hidden h-[56px] w-[110px] rounded-[16px] border border-white/60 bg-white/45 backdrop-blur-sm md:block"
              style={{ transform: 'rotateY(24deg) rotateZ(-12deg)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Hairline Key-Facts Strip Directly Below Portrait Base */}
      <div className="relative z-30 border-y border-[#e7e5df] bg-white/90 backdrop-blur-sm">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-[#e7e5df] px-5 md:grid-cols-4 md:px-8">
          {stats.slice(0, 4).map((stat) => (
            <div key={stat.id} className="px-4 py-5 text-center md:px-6 md:py-6">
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
