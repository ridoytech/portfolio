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
      className="relative overflow-hidden border-b border-[#eceae4] bg-[#fafaf8] pt-5 md:pt-7"
    >
      {/* Full-Width Balanced Canvas (no squeezed middle gap on wide monitors!) */}
      <div className="relative mx-auto min-h-[700px] w-full max-w-[1800px] px-6 sm:min-h-[740px] md:px-10 lg:min-h-[790px] lg:px-16">
        {/* Delicate Curved SVG Connector Lines spanning edge-to-orbit */}
        <svg
          viewBox="0 0 1800 790"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-10 hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          {/* Left card bottom -> outer left orbit ring (Card 1/2) */}
          <path
            d="M 218 402 C 218 545, 420 580, 620 532"
            stroke="#d8d5cc"
            strokeWidth="1.25"
            fill="none"
          />
          {/* Right card bottom -> outer right orbit ring (Card 6) */}
          <path
            d="M 1572 478 C 1510 600, 1320 620, 1140 572"
            stroke="#d8d5cc"
            strokeWidth="1.25"
            fill="none"
          />
        </svg>

        {/* === RIGHT TOP: Rotating Circular Badge (balanced right margin) === */}
        <div className="pointer-events-none absolute right-[5%] top-[9%] z-20 hidden lg:block xl:right-[6%]">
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
        <div className="animate-float-gentle absolute left-[4.5%] top-[23%] z-30 hidden min-h-[224px] w-[204px] -rotate-[8deg] flex-col justify-between rounded-[28px] border border-[#eeece6] bg-white p-6 shadow-[0_24px_54px_-24px_rgba(17,17,16,0.14)] lg:flex xl:left-[6%]">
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

        {/* === RIGHT MID: Tall Tilted White Card === */}
        <div
          className="animate-float-gentle absolute right-[4.5%] top-[33%] z-30 hidden min-h-[224px] w-[204px] rotate-[7deg] flex-col justify-between rounded-[28px] border border-[#eeece6] bg-white p-6 shadow-[0_24px_54px_-24px_rgba(17,17,16,0.14)] lg:flex xl:right-[6%]"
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
            <p className="text-[16px] font-semibold leading-[1.22] tracking-[-0.015em] text-[#111110]">
              {settings.hero_right_card_title}
            </p>
            <p className="mt-2 text-[12px] leading-[1.45] text-[#75736c]">
              {settings.hero_right_card_subtitle}
            </p>
          </div>
        </div>

        {/* === LEFT BOTTOM: Social Proof + Avatars === */}
        <div className="absolute bottom-[9%] left-[4.5%] z-30 hidden max-w-[205px] lg:block xl:left-[6%]">
          <span className="mb-2.5 block h-px w-6 bg-[#d4d1c9]" />
          <p className="text-[12.5px] leading-[1.45] text-[#5f5e59]">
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
        <div className="absolute bottom-[10%] right-[4.5%] z-30 hidden text-left lg:block xl:right-[6%]">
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
            <span className="block">{settings.hero_title_line1}</span>
            <span className="block italic text-[#171715]">{settings.hero_title_line2}</span>
          </h1>

          <p className="mx-auto mt-4 max-w-[540px] text-[15px] leading-[1.55] text-[#5f5e59] md:text-[16.5px]">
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

        {/* === CENTER BOTTOM: Exact 7-Card Revolving Cylindrical Orbit Ring Around Portrait === */}
        <div
          className="relative mx-auto mt-4 flex h-[360px] w-full max-w-[920px] items-end justify-center sm:h-[420px] md:mt-0 md:h-[468px] lg:h-[480px]"
          style={{ perspective: '880px' }}
        >
          {/* Soft ambient halo behind skull so curved frosted cards pop */}
          <div
            className="pointer-events-none absolute bottom-10 left-1/2 h-[320px] w-[480px] -translate-x-1/2 rounded-full bg-white/90 blur-3xl"
            aria-hidden="true"
          />

          {/* Orbit Cylinder Wrapper */}
          <div
            className="relative flex h-full w-full items-end justify-center"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* CARD [1] — Far Left Upper, curving AWAY into the background cylinder */}
            <div
              className="pointer-events-none absolute bottom-[40%] left-[12%] z-[6] hidden h-[116px] w-[112px] overflow-hidden rounded-[20px] border border-white/80 bg-white/75 opacity-75 shadow-[0_18px_36px_-18px_rgba(17,17,16,0.22)] sm:block md:left-[15%]"
              style={{
                transformOrigin: 'right center',
                transform: 'rotateY(62deg) rotateZ(-4deg) skewY(-10deg) translateZ(-24px)',
              }}
              aria-hidden="true"
            >
              <img
                src="/images/orbit-mountain.jpg"
                alt=""
                className="h-full w-full scale-125 object-cover object-top grayscale opacity-55"
              />
            </div>

            {/* CARD [2] — Left Lower, REAL B&W Mountain Photo curving around lower-left arc */}
            <div
              className="pointer-events-none absolute bottom-[16%] left-[11%] z-[13] hidden h-[138px] w-[166px] overflow-hidden rounded-[24px] border border-white/85 bg-white shadow-[0_26px_54px_-22px_rgba(17,17,16,0.36)] sm:block md:left-[13%]"
              style={{
                transformOrigin: 'right center',
                transform: 'rotateY(46deg) rotateZ(-6deg) skewY(-8deg)',
              }}
              aria-hidden="true"
            >
              <img
                src="/images/orbit-mountain.jpg"
                alt=""
                className="h-full w-full object-cover grayscale contrast-125"
              />
            </div>

            {/* CARD [7] — Top-Right Back Faded Frosted Glass Card (curving away behind crown) */}
            <div
              className="pointer-events-none absolute bottom-[47%] right-[19%] z-[7] hidden h-[112px] w-[118px] rounded-[22px] border border-white/85 bg-gradient-to-br from-[#e2e0da]/75 via-[#f4f3ef]/70 to-white/35 backdrop-blur-md sm:block md:right-[21%]"
              style={{
                transformOrigin: 'left center',
                transform: 'rotateY(-48deg) rotateZ(5deg) skewY(7deg) translateZ(-18px)',
              }}
              aria-hidden="true"
            />

            {/* Back Right Slim Dark Curved Rim Sliver (completes revolving 360° carousel illusion) */}
            <div
              className="pointer-events-none absolute bottom-[30%] right-[12%] z-[8] hidden h-[126px] w-[82px] overflow-hidden rounded-[20px] border border-white/65 opacity-85 shadow-md sm:block md:right-[14%]"
              style={{
                transformOrigin: 'left center',
                transform: 'rotateY(-66deg) rotateZ(6deg) skewY(11deg) translateZ(-14px)',
              }}
              aria-hidden="true"
            >
              <img
                src="/images/orbit-moon.jpg"
                alt=""
                className="h-full w-full object-cover grayscale contrast-125"
              />
            </div>

            {/* USER'S CROPPED B&W PORTRAIT — Centerpiece */}
            <img
              src={settings.portrait_url || '/images/irfan-portrait.png'}
              alt={`${settings.owner_name} portrait`}
              className="pointer-events-none relative z-10 h-full max-h-[472px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
            />

            {/* CARD [3] — Upper-Left Front Curved Frosted Glass Card (`Applied AI` / Lime badge) */}
            <div
              className="pointer-events-none absolute bottom-[52%] left-[19%] z-20 hidden w-[212px] rounded-[22px] border border-white/90 px-4 py-4 shadow-[0_24px_50px_-22px_rgba(17,17,16,0.22)] backdrop-blur-xl sm:block md:left-[21%]"
              style={{
                transformOrigin: 'right center',
                transform: 'rotateY(24deg) rotateZ(-6deg) skewY(-3deg)',
                background:
                  'linear-gradient(112deg, rgba(255,255,255,0.96) 0%, rgba(246,245,241,0.88) 58%, rgba(210,209,204,0.68) 100%)',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#d9f99d] text-[#111110] shadow-xs">
                  <Cpu className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold leading-tight text-[#111110]">
                    Applied AI
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-[#4c4b46]">
                    RAG &amp; grounded agents
                  </p>
                </div>
              </div>
            </div>

            {/* CARD [4] — Lower-Left Front Focal Curved Frosted Glass Card (`Full-Stack` / Lavender badge) */}
            <div
              className="pointer-events-none absolute bottom-[22%] left-[25%] z-20 hidden w-[228px] rounded-[24px] border border-white/95 px-5 py-4.5 shadow-[0_28px_56px_-22px_rgba(17,17,16,0.26)] backdrop-blur-xl sm:block md:left-[27%]"
              style={{
                transformOrigin: 'center center',
                transform: 'rotateY(14deg) rotateZ(-3deg) skewY(-2deg)',
                background:
                  'linear-gradient(115deg, rgba(255,255,255,0.98) 0%, rgba(244,243,239,0.90) 64%, rgba(206,204,198,0.74) 100%)',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ddd6fe] text-[#111110] shadow-xs">
                  <Code2 className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[15px] font-semibold leading-tight text-[#111110]">
                    Full-Stack
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-tight text-[#4c4b46]">
                    Next.js, NestJS &amp; Postgres
                  </p>
                </div>
              </div>
            </div>

            {/* CARD [6] — Right Upper Front Curved Frosted Glass Card (`Architecture` / Amber badge) */}
            <div
              className="pointer-events-none absolute bottom-[32%] right-[16%] z-20 hidden w-[212px] rounded-[22px] border border-white/92 px-4 py-4 shadow-[0_24px_50px_-22px_rgba(17,17,16,0.22)] backdrop-blur-xl sm:block md:right-[18%]"
              style={{
                transformOrigin: 'left center',
                transform: 'rotateY(-28deg) rotateZ(5deg) skewY(4deg)',
                background:
                  'linear-gradient(248deg, rgba(255,255,255,0.96) 0%, rgba(246,245,241,0.90) 62%, rgba(214,212,206,0.72) 100%)',
              }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#fed7aa] text-[#111110] shadow-xs">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-[14px] font-semibold leading-tight text-[#111110]">
                    Architecture
                  </p>
                  <p className="mt-0.5 text-[11px] leading-tight text-[#4c4b46]">
                    Ideas turned into systems
                  </p>
                </div>
              </div>
            </div>

            {/* CARD [5] — Right Lower REAL B&W Crescent Moon Photo curving directly under Card 6 */}
            <div
              className="pointer-events-none absolute bottom-[8%] right-[17%] z-[19] hidden h-[122px] w-[158px] overflow-hidden rounded-[22px] border border-white/70 bg-[#121211] shadow-[0_28px_56px_-18px_rgba(17,17,16,0.44)] sm:block md:right-[19%]"
              style={{
                transformOrigin: 'left center',
                transform: 'rotateY(-32deg) rotateZ(6deg) skewY(5deg)',
              }}
              aria-hidden="true"
            >
              <img
                src="/images/orbit-moon.jpg"
                alt=""
                className="h-full w-full object-cover grayscale contrast-125"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
