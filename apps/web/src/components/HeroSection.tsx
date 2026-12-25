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
} from 'lucide-react';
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
      className="relative overflow-hidden border-b border-[#eceae4] bg-[#fafaf8] pt-6 md:pt-8"
    >
      {/* Full-Canvas Exact Reference Hero Stage */}
      <div className="relative mx-auto min-h-[700px] max-w-[1400px] px-5 sm:min-h-[740px] md:px-8 lg:min-h-[790px]">
        {/* Delicate Curved SVG Connector Lines (exact left & right arcs) */}
        <svg
          viewBox="0 0 1400 790"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          {/* Left card bottom -> outer left orbit card */}
          <path
            d="M 185 385 C 185 505, 290 545, 425 510"
            stroke="#d8d5cc"
            strokeWidth="1.25"
            fill="none"
          />
          {/* Right card bottom -> outer right orbit card */}
          <path
            d="M 1190 455 C 1150 560, 1045 585, 935 552"
            stroke="#d8d5cc"
            strokeWidth="1.25"
            fill="none"
          />
        </svg>

        {/* === RIGHT TOP: Rotating Circular Badge === */}
        <div className="pointer-events-none absolute right-[6%] top-[10%] z-20 hidden lg:block xl:right-[8.5%]">
          <div className="relative flex h-[106px] w-[106px] items-center justify-center">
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

        {/* === LEFT TOP: Tilted Floating White Card === */}
        <div className="animate-float-gentle absolute left-[5.5%] top-[23%] z-30 hidden min-h-[208px] w-[186px] -rotate-[8deg] flex-col justify-between rounded-[26px] border border-[#eeece6] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(17,17,16,0.14)] lg:flex xl:left-[7.5%]">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f5f4f0] text-[#111110]">
            <AudioLines className="h-5 w-5" />
          </div>
          <div className="mt-4">
            <p className="text-[15px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_left_card_title}
            </p>
            <p className="mt-2 text-[11.5px] leading-[1.45] text-[#75736c]">
              {settings.hero_left_card_subtitle}
            </p>
          </div>
        </div>

        {/* === RIGHT MID: Tilted Floating White Card === */}
        <div
          className="animate-float-gentle absolute right-[5.5%] top-[33%] z-30 hidden min-h-[208px] w-[186px] rotate-[7deg] flex-col justify-between rounded-[26px] border border-[#eeece6] bg-white p-5 shadow-[0_22px_50px_-24px_rgba(17,17,16,0.14)] lg:flex xl:right-[7.5%]"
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
          <div className="mt-4">
            <p className="text-[15px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_right_card_title}
            </p>
            <p className="mt-2 text-[11.5px] leading-[1.45] text-[#75736c]">
              {settings.hero_right_card_subtitle}
            </p>
          </div>
        </div>

        {/* === LEFT BOTTOM: Social Proof + Avatars === */}
        <div className="absolute bottom-[9%] left-[5.5%] z-30 hidden max-w-[185px] lg:block xl:left-[7.5%]">
          <span className="mb-2.5 block h-px w-5 bg-[#d4d1c9]" />
          <p className="text-[12px] leading-[1.45] text-[#5f5e59]">
            {settings.hero_social_proof}
          </p>
          <div className="mt-3 flex items-center -space-x-1.5">
            {['TA', 'SJ', 'RK', 'MN'].map((init, i) => (
              <span
                key={init}
                className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[#fafaf8] text-[9.5px] font-semibold ${
                  i % 2 === 0 ? 'bg-[#1f1f1d] text-white' : 'bg-[#d9d6cf] text-[#111110]'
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

        {/* === RIGHT BOTTOM: Sparkle + Tagline === */}
        <div className="absolute bottom-[10%] right-[5.5%] z-30 hidden text-left lg:block xl:right-[7.5%]">
          <svg
            viewBox="0 0 24 24"
            className="mb-2.5 h-5 w-5 text-[#111110]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
          </svg>
          <div className="flex items-start gap-2.5">
            <span className="mt-2 block h-px w-5 bg-[#d4d1c9]" />
            <p className="text-[12.5px] font-medium leading-[1.35] text-[#5f5e59]">
              {taglineLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* === CENTER TOP: Editorial Serif Headline, Subtitle & CTAs === */}
        <div className="relative z-20 mx-auto max-w-[720px] pt-2 text-center md:pt-4">
          <h1 className="font-editorial text-[52px] font-normal leading-[0.94] tracking-[-0.028em] text-[#111110] sm:text-[68px] md:text-[84px]">
            <span className="block">{settings.hero_title_line1}</span>
            <span className="block italic text-[#171715]">{settings.hero_title_line2}</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[500px] text-[15px] leading-[1.55] text-[#5f5e59] md:text-[16px]">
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

        {/* === CENTER BOTTOM: Cropped Portrait + EXACT 7-Card Curved 3D Orbit Ring === */}
        <div
          className="relative mx-auto mt-4 flex h-[340px] w-full max-w-[820px] items-end justify-center sm:h-[410px] md:mt-1 md:h-[455px] lg:h-[468px]"
          style={{ perspective: '980px' }}
        >
          {/* Soft ambient glow behind head */}
          <div
            className="pointer-events-none absolute bottom-10 left-1/2 h-[300px] w-[420px] -translate-x-1/2 rounded-full bg-white/85 blur-3xl"
            aria-hidden="true"
          />

          {/* [1] BACK-LEFT UPPER CURVED PHOTO CARD (Faded mist landscape) */}
          <div
            className="pointer-events-none absolute bottom-[44%] left-[4%] z-[6] hidden h-[96px] w-[112px] overflow-hidden rounded-[18px] border border-white/75 opacity-60 shadow-sm sm:block md:left-[8%]"
            style={{
              transform: 'rotateY(52deg) rotateZ(-6deg) skewY(-8deg)',
              transformStyle: 'preserve-3d',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-mountain.jpg"
              alt=""
              className="h-full w-full scale-125 object-cover object-top grayscale opacity-45 blur-[0.5px]"
            />
          </div>

          {/* [2] MID-LEFT REAL B&W MOUNTAIN PHOTO CARD (curved inward) */}
          <div
            className="pointer-events-none absolute bottom-[22%] left-[5%] z-[13] hidden h-[126px] w-[138px] overflow-hidden rounded-[22px] border border-white/80 bg-white shadow-[0_24px_48px_-20px_rgba(17,17,16,0.34)] sm:block md:left-[7%]"
            style={{
              transform: 'rotateY(42deg) rotateZ(-10deg) skewY(-6deg)',
              transformStyle: 'preserve-3d',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-mountain.jpg"
              alt=""
              className="h-full w-full object-cover grayscale contrast-115"
            />
          </div>

          {/* [5] TOP-RIGHT BACK FADED GLASS CARD (tucked behind right crown) */}
          <div
            className="pointer-events-none absolute bottom-[55%] right-[16%] z-[6] hidden h-[94px] w-[108px] rounded-[20px] border border-white/75 bg-gradient-to-br from-[#e2e0da]/75 via-white/60 to-white/35 backdrop-blur-md sm:block md:right-[19%]"
            style={{
              transform: 'rotateY(-36deg) rotateZ(10deg) skewY(6deg)',
              transformStyle: 'preserve-3d',
            }}
            aria-hidden="true"
          />

          {/* [Extra right-edge sliver dark curved card for full 360° carousel depth] */}
          <div
            className="pointer-events-none absolute bottom-[38%] right-[7%] z-[7] hidden h-[108px] w-[72px] overflow-hidden rounded-[18px] border border-white/65 opacity-75 sm:block md:right-[9%]"
            style={{
              transform: 'rotateY(-64deg) rotateZ(8deg) skewY(8deg)',
              transformStyle: 'preserve-3d',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-moon.jpg"
              alt=""
              className="h-full w-full object-cover grayscale contrast-125"
            />
          </div>

          {/* USER'S CROPPED B&W PORTRAIT — Dead-Center, Heroic, Seamless Multiply Blend */}
          <img
            src={settings.portrait_url || '/images/irfan-portrait.png'}
            alt={`${settings.owner_name} portrait`}
            className="pointer-events-none relative z-10 h-full max-h-[465px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
          />

          {/* [3] FRONT-LEFT UPPER FROSTED GLASS CARD — Applied AI (Lime badge, clear of face & lips) */}
          <div
            className="glass-orbit-card pointer-events-none absolute bottom-[52%] left-[7%] z-20 hidden w-[198px] rounded-[22px] px-4 py-3.5 sm:block md:left-[9%]"
            style={{
              transform: 'rotateY(24deg) rotateZ(-9deg) skewY(-3deg)',
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.97) 0%, rgba(255,255,255,0.92) 60%, rgba(255,255,255,0.78) 100%)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#d9f99d] text-[#111110]">
                <Cpu className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold leading-tight text-[#111110]">
                  Applied AI
                </p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-[#5a5954]">
                  RAG &amp; grounded agents
                </p>
              </div>
            </div>
          </div>

          {/* [4] FRONT-LEFT LOWER FOCAL FROSTED GLASS CARD — Full-Stack (Lavender badge) */}
          <div
            className="glass-orbit-card pointer-events-none absolute bottom-[22%] left-[19%] z-20 hidden w-[216px] rounded-[24px] px-5 py-4 sm:block md:left-[21%]"
            style={{
              transform: 'rotateY(14deg) rotateZ(-5deg) skewY(-2deg)',
              background:
                'linear-gradient(120deg, rgba(255,255,255,0.96) 0%, rgba(250,250,248,0.88) 65%, rgba(255,255,255,0.68) 100%)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ddd6fe] text-[#111110]">
                <Code2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[15px] font-semibold leading-tight text-[#111110]">
                  Full-Stack
                </p>
                <p className="mt-0.5 text-[11px] leading-tight text-[#5a5954]">
                  Next.js, NestJS &amp; Postgres
                </p>
              </div>
            </div>
          </div>

          {/* [6] FRONT-RIGHT UPPER FROSTED GLASS CARD — Architecture (Amber badge) */}
          <div
            className="glass-orbit-card pointer-events-none absolute bottom-[34%] right-[11%] z-20 hidden w-[198px] rounded-[22px] px-4 py-3.5 sm:block md:right-[12%]"
            style={{
              transform: 'rotateY(-26deg) rotateZ(7deg) skewY(3deg)',
              background:
                'linear-gradient(235deg, rgba(255,255,255,0.96) 0%, rgba(250,250,248,0.88) 60%, rgba(255,255,255,0.62) 100%)',
            }}
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#fed7aa] text-[#111110]">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold leading-tight text-[#111110]">
                  Architecture
                </p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-[#5a5954]">
                  Ideas turned into systems
                </p>
              </div>
            </div>
          </div>

          {/* [7] RIGHT-LOWER REAL B&W MOON/PLANET PHOTO CARD (curved inward) */}
          <div
            className="pointer-events-none absolute bottom-[12%] right-[11%] z-[19] hidden h-[116px] w-[142px] overflow-hidden rounded-[22px] border border-white/60 bg-[#141413] shadow-[0_24px_48px_-18px_rgba(17,17,16,0.42)] sm:block md:right-[12%]"
            style={{
              transform: 'rotateY(-28deg) rotateZ(8deg) skewY(4deg)',
              transformStyle: 'preserve-3d',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-moon.jpg"
              alt=""
              className="h-full w-full object-cover grayscale contrast-115"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
