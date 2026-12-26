'use client';

import React from 'react';

interface OrbitProps {
  portraitUrl: string;
  ownerName: string;
}

/**
 * Dual-layer curved-cylinder SVG orbit ring refined to match the Mindly reference:
 * - Back layer (z-5): Card 1 (thin left horizon), Card 7 (upper-right frosted glass),
 *   razor-thin receding dark carousel card, and whisper-faint bottom anchor plates.
 * - Portrait (z-10): Irfan's untouched real B&W photograph blended via mix-blend-multiply.
 * - Front layer (z-20): Card 2 (B&W mountain), Card 3 (Applied AI), Card 4 (Full-Stack),
 *   Card 6 (Architecture), and Card 5 (B&W crescent moon) with true curved Bezier edges,
 *   ultra-airy translucent glass fades, and hairline specular rim highlights.
 */
export default function OrbitRingHero({ portraitUrl, ownerName }: OrbitProps) {
  return (
    <div className="relative mx-auto mt-1 h-[380px] w-full max-w-[960px] sm:h-[430px] md:h-[485px] lg:h-[510px]">
      {/* Soft ambient light behind portrait so translucent glass melts naturally */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 z-[1] h-[360px] w-[580px] -translate-x-1/2 rounded-full bg-white/95 blur-3xl"
        aria-hidden="true"
      />

      {/* === BACK CURVED RING LAYER (z-5: strictly behind portrait) === */}
      <svg
        viewBox="0 0 940 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full sm:block"
        aria-hidden="true"
      >
        <defs>
          {/* Card 1: steep slim curved far-left horizon card */}
          <clipPath id="clipCard1Thin">
            <path d="M 104 164 Q 104 142 122 132 Q 158 112 192 104 Q 204 102 203 118 L 194 218 Q 192 232 178 238 Q 146 250 116 264 Q 102 270 103 252 Z" />
          </clipPath>

          {/* Thin receding dark carousel plane on far right (replaces chunky quarter-circle!) */}
          <clipPath id="clipRightThinSliver">
            <path d="M 728 112 Q 748 124 764 148 Q 774 164 772 182 L 760 258 Q 758 272 744 264 Q 730 256 720 242 Q 714 234 716 220 Z" />
          </clipPath>

          <linearGradient id="card1VeilThin" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#fafaf8" stopOpacity="0.80" />
            <stop offset="58%" stopColor="#f2f1ed" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.65" />
          </linearGradient>

          <linearGradient id="card7SoftGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eceae4" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#f6f5f2" stopOpacity="0.56" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.16" />
          </linearGradient>

          <linearGradient id="rightSliverGrad" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#2c2c29" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#1c1c1a" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#f5f4f0" stopOpacity="0.32" />
          </linearGradient>

          <linearGradient id="ghostAnchor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#eae8e1" stopOpacity="0.14" />
          </linearGradient>
        </defs>

        {/* Whisper-faint bottom-left grounding glass plate */}
        <path
          d="M 192 384 Q 192 368 208 364 L 284 344 Q 298 341 298 357 L 298 462 Q 298 478 284 482 L 208 494 Q 192 497 192 480 Z"
          fill="url(#ghostAnchor)"
          opacity="0.52"
        />

        {/* Whisper-faint bottom-right grounding glass plate */}
        <path
          d="M 556 392 Q 556 376 572 379 L 650 394 Q 664 397 664 413 L 664 480 Q 664 494 650 494 L 572 494 Q 556 494 556 478 Z"
          fill="url(#ghostAnchor)"
          opacity="0.44"
        />

        {/* [1] Far-left slim curved landscape slice (steeply tilted peeking left!) */}
        <g transform="translate(-8, 10)">
          <g clipPath="url(#clipCard1Thin)">
            <image
              href="/images/orbit-mountain.jpg"
              x="92"
              y="96"
              width="128"
              height="182"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.52"
            />
            <rect x="92" y="96" width="128" height="182" fill="url(#card1VeilThin)" />
          </g>
          <path
            d="M 104 164 Q 104 142 122 132 Q 158 112 192 104 Q 204 102 203 118 L 194 218 Q 192 232 178 238 Q 146 250 116 264 Q 102 270 103 252 Z"
            stroke="#ffffff"
            strokeOpacity="0.88"
            strokeWidth="1.15"
            fill="none"
          />
        </g>

        {/* [7] Upper-right curved frosted translucent glass plate */}
        <path
          d="M 588 64 Q 588 46 606 50 Q 648 62 680 80 Q 696 89 694 107 L 686 184 Q 684 200 668 194 Q 630 180 598 172 Q 582 169 584 152 Z"
          fill="url(#card7SoftGlass)"
          stroke="#ffffff"
          strokeOpacity="0.85"
          strokeWidth="1.15"
        />

        {/* Razor-thin steeply receding dark carousel card (matches Mindly reference!) */}
        <g>
          <g clipPath="url(#clipRightThinSliver)">
            <image
              href="/images/orbit-moon.jpg"
              x="706"
              y="102"
              width="82"
              height="176"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.72"
            />
            <rect x="706" y="102" width="82" height="176" fill="url(#rightSliverGrad)" />
          </g>
          <path
            d="M 728 112 Q 748 124 764 148 Q 774 164 772 182 L 760 258 Q 758 272 744 264 Q 730 256 720 242 Q 714 234 716 220 Z"
            stroke="#ffffff"
            strokeOpacity="0.72"
            strokeWidth="1"
            fill="none"
          />
        </g>
      </svg>

      {/* === CENTER UNTOUCHED B&W PORTRAIT (z-10) === */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-end justify-center">
        <img
          src={portraitUrl}
          alt={`${ownerName} portrait`}
          className="h-full max-h-[502px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
        />
      </div>

      {/* === FRONT CURVED RING LAYER (z-20: ultra-airy translucent bent glass ribbons!) === */}
      <svg
        viewBox="0 0 940 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full sm:block"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Feather-soft ambient shadow (no heavy dark box look!) */}
          <filter id="airyGlassShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="11" floodColor="#111110" floodOpacity="0.065" />
          </filter>
          <filter id="airyPhotoShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="12" stdDeviation="13" floodColor="#111110" floodOpacity="0.14" />
          </filter>

          {/* True curved trapezoidal Bezier clip paths */}
          <clipPath id="clipMountainCurved">
            <path d="M 102 288 Q 100 268 118 258 Q 192 216 276 196 Q 294 192 292 212 L 284 316 Q 282 334 265 340 Q 190 368 120 400 Q 104 407 104 388 Z" />
          </clipPath>

          {/* Moon card sloped EXACTLY parallel underneath Architecture! */}
          <clipPath id="clipMoonCurved">
            <path d="M 608 310 Q 608 293 626 298 Q 702 318 762 354 Q 778 363 776 382 L 770 444 Q 768 460 752 453 Q 692 426 624 406 Q 608 401 608 384 Z" />
          </clipPath>

          {/* Weightless smoky frosted-glass gradients (melting smoothly at distant edges!) */}
          <linearGradient id="glassAppliedAiry" x1="0" y1="0" x2="1" y2="0.55">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.90" />
            <stop offset="50%" stopColor="#f5f4f0" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#c5c3bd" stopOpacity="0.46" />
          </linearGradient>

          <linearGradient id="glassFullStackAiry" x1="0" y1="0" x2="1" y2="0.75">
            <stop offset="0%" stopColor="#f5f4f0" stopOpacity="0.92" />
            <stop offset="46%" stopColor="#ffffff" stopOpacity="0.80" />
            <stop offset="100%" stopColor="#b8b6af" stopOpacity="0.54" />
          </linearGradient>

          <linearGradient id="glassArchAiry" x1="0" y1="0.2" x2="1" y2="0.8">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="54%" stopColor="#f4f3ef" stopOpacity="0.76" />
            <stop offset="100%" stopColor="#d9d7d1" stopOpacity="0.44" />
          </linearGradient>

          <linearGradient id="mountainSoftVeil" x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stopColor="#fafaf8" stopOpacity="0.62" />
            <stop offset="30%" stopColor="#ffffff" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#111110" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="specularHairline" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#dedcd5" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* [2] LEFT-LOWER REAL B&W MOUNTAIN PHOTO — true curved sweep */}
        <g filter="url(#airyPhotoShadow)">
          <g clipPath="url(#clipMountainCurved)">
            <image
              href="/images/orbit-mountain.jpg"
              x="92"
              y="186"
              width="216"
              height="228"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x="92" y="186" width="216" height="228" fill="url(#mountainSoftVeil)" />
          </g>
          <path
            d="M 102 288 Q 100 268 118 258 Q 192 216 276 196 Q 294 192 292 212 L 284 316 Q 282 334 265 340 Q 190 368 120 400 Q 104 407 104 388 Z"
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="1.15"
            fill="none"
          />
        </g>

        {/* [3] UPPER-LEFT CURVED FROSTED CARD — Applied AI (airy glass, completely clear of face!) */}
        <g filter="url(#airyGlassShadow)" transform="translate(-52, 2)">
          <path
            d="M 164 134 Q 164 114 182 108 Q 262 84 342 74 Q 360 72 359 90 L 357 152 Q 357 170 339 173 Q 260 184 182 210 Q 164 216 164 198 Z"
            fill="url(#glassAppliedAiry)"
            stroke="url(#specularHairline)"
            strokeWidth="1.15"
          />
          <foreignObject x="174" y="96" width="180" height="82">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '0 8px',
                transform: 'rotate(-8.5deg) skewY(-2deg)',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  background: '#d9f99d',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(17,17,16,0.06)',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <rect x="9" y="9" width="6" height="6" />
                  <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#1a1a18', lineHeight: 1.15 }}>
                  Applied AI
                </div>
                <div style={{ fontSize: 10.5, color: '#5c5b55', lineHeight: 1.25, marginTop: 2 }}>
                  RAG &amp; grounded agents
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [4] LOWER-LEFT FOCAL CURVED FROSTED CARD — Full-Stack (smoky frosted glass ribbon!) */}
        <g filter="url(#airyGlassShadow)">
          <path
            d="M 224 300 Q 224 280 243 277 Q 332 260 424 254 Q 444 253 444 273 L 444 338 Q 444 357 424 359 Q 332 366 243 384 Q 224 388 224 368 Z"
            fill="url(#glassFullStackAiry)"
            stroke="url(#specularHairline)"
            strokeWidth="1.2"
          />
          <foreignObject x="236" y="280" width="202" height="84">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '0 10px',
                transform: 'rotate(-5deg) skewY(-1deg)',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: '#c4b5fd',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 8px rgba(17,17,16,0.06)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#141413', lineHeight: 1.15 }}>
                  Full-Stack
                </div>
                <div style={{ fontSize: 11, color: '#52514c', lineHeight: 1.25, marginTop: 2 }}>
                  Next.js, NestJS &amp; Postgres
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [6] RIGHT UPPER CURVED FROSTED CARD — Architecture (steeper downward-right curve matching Moon!) */}
        <g filter="url(#airyGlassShadow)">
          <path
            d="M 604 188 Q 604 170 622 175 Q 702 194 768 228 Q 784 236 782 255 L 776 312 Q 774 328 758 320 Q 694 290 620 274 Q 604 270 604 252 Z"
            fill="url(#glassArchAiry)"
            stroke="url(#specularHairline)"
            strokeWidth="1.15"
          />
          <foreignObject x="610" y="202" width="164" height="86">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                padding: '0 8px',
                transform: 'rotate(13deg) skewY(3deg)',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  background: '#fdba74',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 6px rgba(17,17,16,0.06)',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#141413', lineHeight: 1.15 }}>
                  Architecture
                </div>
                <div style={{ fontSize: 10, color: '#5c5b55', lineHeight: 1.25, marginTop: 2 }}>
                  Ideas turned into systems
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [5] RIGHT LOWER REAL B&W CRESCENT MOON — exact parallel curve with subtle reflection dot! */}
        <g filter="url(#airyPhotoShadow)">
          <g clipPath="url(#clipMoonCurved)">
            <image
              href="/images/orbit-moon.jpg"
              x="598"
              y="286"
              width="192"
              height="182"
              preserveAspectRatio="xMidYMid slice"
            />
            <circle cx="634" cy="322" r="2.2" fill="#ffffff" opacity="0.55" />
          </g>
          <path
            d="M 608 310 Q 608 293 626 298 Q 702 318 762 354 Q 778 363 776 382 L 770 444 Q 768 460 752 453 Q 692 426 624 406 Q 608 401 608 384 Z"
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth="1.1"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
