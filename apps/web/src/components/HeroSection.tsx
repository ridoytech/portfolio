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
      <div className="relative mx-auto min-h-[710px] w-full max-w-[1800px] px-6 sm:min-h-[750px] md:px-10 lg:min-h-[800px] lg:px-16">
        {/* Delicate Curved SVG Connector Lines */}
        <svg
          viewBox="0 0 1800 800"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-[2] hidden h-full w-full lg:block"
          aria-hidden="true"
        >
          <path
            d="M 218 408 C 218 555, 385 592, 550 548"
            stroke="#d8d5cc"
            strokeWidth="1.25"
            fill="none"
          />
          <path
            d="M 1572 482 C 1510 605, 1365 628, 1215 582"
            stroke="#d8d5cc"
            strokeWidth="1.25"
            fill="none"
          />
        </svg>

        {/* === RIGHT TOP: Rotating Circular Badge === */}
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

        {/* === CENTER BOTTOM: WIDE 7-CARD CURVED CYLINDRICAL ORBIT (low perspective = REAL curved bend!) === */}
        <div className="relative mx-auto mt-2 flex h-[370px] w-full max-w-[1060px] items-end justify-center sm:h-[430px] md:mt-0 md:h-[480px] lg:h-[495px]">
          {/* Soft ambient white glow behind head */}
          <div
            className="pointer-events-none absolute bottom-10 left-1/2 z-[1] h-[340px] w-[540px] -translate-x-1/2 rounded-full bg-white/95 blur-3xl"
            aria-hidden="true"
          />

          {/* [1] FAR-LEFT UPPER CURVED CARD — sharp 3D bend curving away into the back */}
          <div
            className="pointer-events-none absolute bottom-[37%] left-[8%] z-[6] hidden h-[132px] w-[138px] overflow-hidden rounded-[22px] border border-white/80 bg-white/75 opacity-80 shadow-[0_20px_40px_-20px_rgba(17,17,16,0.2)] sm:block md:left-[10.5%]"
            style={{
              transformOrigin: 'right center',
              transform: 'perspective(460px) rotateY(58deg) rotateZ(-3deg) skewY(-8deg)',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-mountain.jpg"
              alt=""
              className="h-full w-full scale-125 object-cover object-top grayscale opacity-50"
            />
          </div>

          {/* [7] TOP-RIGHT BACK FROSTED CARD — sharp curved fade behind crown */}
          <div
            className="pointer-events-none absolute bottom-[47%] right-[16%] z-[6] hidden h-[126px] w-[124px] rounded-[24px] border border-white/90 backdrop-blur-md sm:block md:right-[19%]"
            style={{
              transformOrigin: 'left center',
              transform: 'perspective(480px) rotateY(-48deg) rotateZ(4deg) skewY(6deg)',
              background:
                'linear-gradient(155deg, rgba(226,225,220,0.82) 0%, rgba(246,246,243,0.68) 65%, rgba(255,255,255,0.28) 100%)',
            }}
            aria-hidden="true"
          />

          {/* Back-Right Slim Dark Curved Carousel Rim */}
          <div
            className="pointer-events-none absolute bottom-[28%] right-[10%] z-[7] hidden h-[132px] w-[96px] overflow-hidden rounded-[22px] border border-white/70 opacity-85 shadow-md sm:block md:right-[12%]"
            style={{
              transformOrigin: 'left center',
              transform: 'perspective(460px) rotateY(-64deg) rotateZ(4deg) skewY(11deg)',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-moon.jpg"
              alt=""
              className="h-full w-full object-cover grayscale contrast-125"
            />
          </div>

          {/* USER'S CROPPED B&W PORTRAIT — BIG, HEROIC, 100% OPEN FACE */}
          <img
            src={settings.portrait_url || '/images/irfan-portrait.png'}
            alt={`${settings.owner_name} portrait`}
            className="pointer-events-none relative z-10 h-full max-h-[490px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
          />

          {/* [2] LEFT-LOWER REAL B&W MOUNTAIN PHOTO — dramatic wide curved bend! */}
          <div
            className="pointer-events-none absolute bottom-[16%] left-[10%] z-[16] hidden h-[132px] w-[196px] overflow-hidden rounded-[24px] border border-white/85 bg-white shadow-[0_26px_54px_-22px_rgba(17,17,16,0.34)] sm:block md:left-[12%]"
            style={{
              transformOrigin: 'right center',
              transform: 'perspective(490px) rotateY(46deg) rotateZ(-5deg) skewY(-8deg)',
            }}
            aria-hidden="true"
          >
            <img
              src="/images/orbit-mountain.jpg"
              alt=""
              className="h-full w-full object-cover grayscale contrast-125"
            />
          </div>

          {/* [3] UPPER-LEFT CURVED FROSTED CARD — Applied AI (wide, sleek, clear of face & lips!) */}
          <div
            className="pointer-events-none absolute bottom-[52%] left-[11%] z-[22] hidden h-[86px] w-[224px] items-center rounded-[22px] border border-white/95 px-4 shadow-[0_24px_48px_-22px_rgba(17,17,16,0.20)] backdrop-blur-xl sm:flex md:left-[13%]"
            style={{
              transformOrigin: 'right center',
              transform: 'perspective(540px) rotateY(28deg) rotateZ(-6deg) skewY(-4deg)',
              background:
                'linear-gradient(108deg, rgba(255,255,255,0.98) 0%, rgba(246,245,241,0.92) 55%, rgba(214,212,206,0.74) 100%)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#d9f99d] text-[#111110]">
                <Cpu className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold leading-tight text-[#111110]">
                  Applied AI
                </p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-[#4c4b46]">
                  RAG &amp; grounded agents
                </p>
              </div>
            </div>
          </div>

          {/* [4] LOWER-LEFT FOCAL CURVED FROSTED CARD — Full-Stack (sleek horizontal glass curve over neck/collar!) */}
          <div
            className="pointer-events-none absolute bottom-[22%] left-[21%] z-[24] hidden h-[92px] w-[238px] items-center rounded-[24px] border border-white px-5 shadow-[0_28px_56px_-22px_rgba(17,17,16,0.26)] backdrop-blur-xl sm:flex md:left-[23%]"
            style={{
              transformOrigin: 'center center',
              transform: 'perspective(560px) rotateY(18deg) rotateZ(-4deg) skewY(-2deg)',
              background:
                'linear-gradient(112deg, rgba(255,255,255,0.98) 0%, rgba(245,244,240,0.92) 60%, rgba(208,206,200,0.78) 100%)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#ddd6fe] text-[#111110]">
                <Code2 className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[14.5px] font-semibold leading-tight text-[#111110]">
                  Full-Stack
                </p>
                <p className="mt-0.5 text-[11px] leading-tight text-[#4c4b46]">
                  Next.js, NestJS &amp; Postgres
                </p>
              </div>
            </div>
          </div>

          {/* [6] RIGHT UPPER CURVED FROSTED CARD — Architecture (sharper inward bend, clear gap above Moon!) */}
          <div
            className="pointer-events-none absolute bottom-[36%] right-[13%] z-[22] hidden h-[106px] w-[198px] items-center rounded-[24px] border border-white/95 px-4 shadow-[0_24px_48px_-22px_rgba(17,17,16,0.20)] backdrop-blur-xl sm:flex md:right-[15%]"
            style={{
              transformOrigin: 'left center',
              transform: 'perspective(500px) rotateY(-34deg) rotateZ(5deg) skewY(5deg)',
              background:
                'linear-gradient(250deg, rgba(255,255,255,0.98) 0%, rgba(246,245,241,0.92) 62%, rgba(214,212,206,0.76) 100%)',
            }}
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#fed7aa] text-[#111110]">
                <Layers className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[13.5px] font-semibold leading-tight text-[#111110]">
                  Architecture
                </p>
                <p className="mt-0.5 text-[10.5px] leading-tight text-[#4c4b46]">
                  Ideas turned into systems
                </p>
              </div>
            </div>
          </div>

          {/* [5] RIGHT LOWER REAL B&W CRESCENT MOON — sleek curved card cleanly spaced BELOW Card 6! */}
          <div
            className="pointer-events-none absolute bottom-[11%] right-[15%] z-[18] hidden h-[106px] w-[160px] overflow-hidden rounded-[22px] border border-white/75 bg-[#121211] shadow-[0_26px_52px_-18px_rgba(17,17,16,0.44)] sm:block md:right-[17%]"
            style={{
              transformOrigin: 'left center',
              transform: 'perspective(490px) rotateY(-38deg) rotateZ(5deg) skewY(7deg)',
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
    </section>
  );
}
