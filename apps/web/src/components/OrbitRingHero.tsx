'use client';

import React from 'react';

interface OrbitProps {
  portraitUrl: string;
  ownerName: string;
}

/**
 * Slimmer, sleeker dual-layer curved-cylinder SVG orbit ring with gentle
 * counter-drifting motion so all 7 cards visibly orbit around Irfan's portrait.
 */
export default function OrbitRingHero({ portraitUrl, ownerName }: OrbitProps) {
  return (
    <div className="relative mx-auto mt-1 h-[380px] w-full max-w-[960px] sm:h-[430px] md:h-[485px] lg:h-[510px]">
      {/* Soft ambient halo behind portrait */}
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
          {/* Card 1: slimmer, narrower far-left horizon card */}
          <clipPath id="clipCard1Thin">
            <path d="M 116 172 Q 116 154 132 146 Q 162 130 190 124 Q 201 122 200 136 L 193 212 Q 191 224 179 229 Q 150 240 126 250 Q 114 255 115 240 Z" />
          </clipPath>

          {/* Thin receding dark carousel plane on far right */}
          <clipPath id="clipRightThinSliver">
            <path d="M 730 124 Q 748 134 762 156 Q 770 170 768 186 L 758 248 Q 756 260 744 254 Q 730 246 722 234 Q 716 226 718 214 Z" />
          </clipPath>

          <linearGradient id="card1VeilThin" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#fafaf8" stopOpacity="0.80" />
            <stop offset="58%" stopColor="#f2f1ed" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.62" />
          </linearGradient>

          <linearGradient id="card7SoftGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eceae4" stopOpacity="0.68" />
            <stop offset="55%" stopColor="#f6f5f2" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.14" />
          </linearGradient>

          <linearGradient id="rightSliverGrad" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#2c2c29" stopOpacity="0.82" />
            <stop offset="55%" stopColor="#1c1c1a" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#f5f4f0" stopOpacity="0.28" />
          </linearGradient>

          <linearGradient id="ghostAnchor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.70" />
            <stop offset="100%" stopColor="#eae8e1" stopOpacity="0.12" />
          </linearGradient>
        </defs>

        {/* Subtle elliptical orbital ring guide line behind head */}
        <ellipse
          cx="462"
          cy="265"
          rx="318"
          ry="118"
          transform="rotate(-4 462 265)"
          stroke="#e1ded6"
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="4 6"
          fill="none"
        />

        {/* Whisper-faint bottom-left grounding glass plate */}
        <path
          d="M 196 392 Q 196 378 210 374 L 278 358 Q 290 355 290 369 L 290 458 Q 290 472 278 476 L 210 488 Q 196 490 196 476 Z"
          fill="url(#ghostAnchor)"
          opacity="0.46"
        />

        {/* Whisper-faint bottom-right grounding glass plate */}
        <path
          d="M 556 398 Q 556 384 570 387 L 642 400 Q 654 403 654 417 L 654 478 Q 654 490 642 490 L 570 490 Q 556 490 556 476 Z"
          fill="url(#ghostAnchor)"
          opacity="0.40"
        />

        {/* [1] Far-left slim curved landscape slice (slow counter-orbit drift) */}
        <g className="orbit-drift-back-l">
          <g transform="translate(-4, 8)">
            <g clipPath="url(#clipCard1Thin)">
              <image
                href="/images/orbit-mountain.jpg"
                x="104"
                y="116"
                width="108"
                height="146"
                preserveAspectRatio="xMidYMid slice"
                opacity="0.54"
              />
              <rect x="104" y="116" width="108" height="146" fill="url(#card1VeilThin)" />
            </g>
            <path
              d="M 116 172 Q 116 154 132 146 Q 162 130 190 124 Q 201 122 200 136 L 193 212 Q 191 224 179 229 Q 150 240 126 250 Q 114 255 115 240 Z"
              stroke="#ffffff"
              strokeOpacity="0.88"
              strokeWidth="1.1"
              fill="none"
            />
          </g>
        </g>

        {/* [7] Upper-right slimmer curved frosted translucent glass plate */}
        <g className="orbit-drift-back-r">
          <path
            d="M 594 82 Q 594 66 610 70 Q 648 80 676 96 Q 690 104 688 120 L 681 182 Q 679 196 665 190 Q 630 178 602 172 Q 588 169 590 154 Z"
            fill="url(#card7SoftGlass)"
            stroke="#ffffff"
            strokeOpacity="0.85"
            strokeWidth="1.1"
          />
        </g>

        {/* Slim receding dark carousel plane on far right */}
        <g className="orbit-drift-back-r">
          <g clipPath="url(#clipRightThinSliver)">
            <image
              href="/images/orbit-moon.jpg"
              x="708"
              y="112"
              width="78"
              height="156"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.72"
            />
            <rect x="708" y="112" width="78" height="156" fill="url(#rightSliverGrad)" />
          </g>
          <path
            d="M 730 124 Q 748 134 762 156 Q 770 170 768 186 L 758 248 Q 756 260 744 254 Q 730 246 722 234 Q 716 226 718 214 Z"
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

      {/* === FRONT CURVED RING LAYER (z-20: slimmer, sleeker orbiting glass ribbons!) === */}
      <svg
        viewBox="0 0 940 500"
        fill="none"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full sm:block"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <filter id="airyGlassShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#111110" floodOpacity="0.06" />
          </filter>
          <filter id="airyPhotoShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#111110" floodOpacity="0.14" />
          </filter>

          {/* Slimmer mountain card */}
          <clipPath id="clipMountainCurved">
            <path d="M 114 282 Q 112 264 128 256 Q 194 222 272 206 Q 288 202 286 220 L 279 306 Q 277 322 261 327 Q 192 350 128 376 Q 114 382 114 364 Z" />
          </clipPath>

          {/* Slimmer crescent moon card sloped parallel underneath Architecture */}
          <clipPath id="clipMoonCurved">
            <path d="M 612 312 Q 612 296 628 300 Q 698 318 754 350 Q 768 358 766 374 L 761 426 Q 759 440 745 434 Q 688 410 626 392 Q 612 388 612 372 Z" />
          </clipPath>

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
            <stop offset="0%" stopColor="#fafaf8" stopOpacity="0.60" />
            <stop offset="28%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#111110" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="specularHairline" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#dedcd5" stopOpacity="0.35" />
          </linearGradient>
        </defs>

        {/* Subtle front orbital arc trace crossing gracefully to reinforce revolving motion */}
        <path
          d="M 108 320 Q 460 442 790 318"
          stroke="#dcd9d1"
          strokeOpacity="0.45"
          strokeWidth="1"
          fill="none"
        />

        {/* [2] LEFT-LOWER SLIM REAL B&W MOUNTAIN PHOTO */}
        <g className="orbit-drift-b" filter="url(#airyPhotoShadow)">
          <g clipPath="url(#clipMountainCurved)">
            <image
              href="/images/orbit-mountain.jpg"
              x="104"
              y="196"
              width="196"
              height="196"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x="104" y="196" width="196" height="196" fill="url(#mountainSoftVeil)" />
          </g>
          <path
            d="M 114 282 Q 112 264 128 256 Q 194 222 272 206 Q 288 202 286 220 L 279 306 Q 277 322 261 327 Q 192 350 128 376 Q 114 382 114 364 Z"
            stroke="#ffffff"
            strokeOpacity="0.82"
            strokeWidth="1.1"
            fill="none"
          />
        </g>

        {/* [3] UPPER-LEFT SLIM FROSTED CARD — Applied AI (compact sleek ribbon, drifting around head!) */}
        <g className="orbit-drift-a" filter="url(#airyGlassShadow)">
          <g transform="translate(-44, 14)">
            <path
              d="M 176 138 Q 176 122 192 117 Q 262 96 332 88 Q 348 86 347 102 L 345 148 Q 345 164 329 166 Q 260 176 192 198 Q 176 203 176 187 Z"
              fill="url(#glassAppliedAiry)"
              stroke="url(#specularHairline)"
              strokeWidth="1.1"
            />
            <foreignObject x="184" y="106" width="158" height="68">
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '9px',
                  padding: '0 6px',
                  transform: 'rotate(-8.5deg) skewY(-2deg)',
                  fontFamily: 'var(--font-sans), Inter, sans-serif',
                }}
              >
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: 8,
                    background: '#d9f99d',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: '0 2px 6px rgba(17,17,16,0.06)',
                  }}
                >
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="9" y="9" width="6" height="6" />
                    <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                  </svg>
                </div>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: '#1a1a18', lineHeight: 1.15 }}>
                    Applied AI
                  </div>
                  <div style={{ fontSize: 9.5, color: '#5c5b55', lineHeight: 1.2, marginTop: 1.5 }}>
                    RAG &amp; agents
                  </div>
                </div>
              </div>
            </foreignObject>
          </g>
        </g>

        {/* [4] LOWER-LEFT FOCAL SLIM FROSTED CARD — Full-Stack */}
        <g className="orbit-drift-b" filter="url(#airyGlassShadow)">
          <path
            d="M 232 308 Q 232 291 249 288 Q 328 274 410 269 Q 428 268 428 285 L 428 334 Q 428 350 410 352 Q 328 358 249 374 Q 232 377 232 360 Z"
            fill="url(#glassFullStackAiry)"
            stroke="url(#specularHairline)"
            strokeWidth="1.15"
          />
          <foreignObject x="242" y="288" width="180" height="72">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '0 8px',
                transform: 'rotate(-5deg) skewY(-1deg)',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
              }}
            >
              <div
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 9,
                  background: '#c4b5fd',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 6px rgba(17,17,16,0.06)',
                }}
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#141413', lineHeight: 1.15 }}>
                  Full-Stack
                </div>
                <div style={{ fontSize: 10, color: '#52514c', lineHeight: 1.2, marginTop: 1.5 }}>
                  Next.js, NestJS &amp; Postgres
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [6] RIGHT UPPER SLIM FROSTED CARD — Architecture */}
        <g className="orbit-drift-c" filter="url(#airyGlassShadow)">
          <path
            d="M 606 198 Q 606 183 622 187 Q 694 204 754 234 Q 768 241 766 257 L 761 300 Q 759 314 745 307 Q 688 281 620 266 Q 606 263 606 248 Z"
            fill="url(#glassArchAiry)"
            stroke="url(#specularHairline)"
            strokeWidth="1.1"
          />
          <foreignObject x="612" y="206" width="150" height="72">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '0 6px',
                transform: 'rotate(13deg) skewY(3deg)',
                fontFamily: 'var(--font-sans), Inter, sans-serif',
              }}
            >
              <div
                style={{
                  width: 26,
                  height: 26,
                  borderRadius: 8,
                  background: '#fdba74',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: '0 2px 6px rgba(17,17,16,0.06)',
                }}
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: '#141413', lineHeight: 1.15 }}>
                  Architecture
                </div>
                <div style={{ fontSize: 9.5, color: '#5c5b55', lineHeight: 1.2, marginTop: 1.5 }}>
                  Ideas to systems
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [5] RIGHT LOWER SLIM REAL B&W CRESCENT MOON */}
        <g className="orbit-drift-d" filter="url(#airyPhotoShadow)">
          <g clipPath="url(#clipMoonCurved)">
            <image
              href="/images/orbit-moon.jpg"
              x="604"
              y="290"
              width="174"
              height="162"
              preserveAspectRatio="xMidYMid slice"
            />
            <circle cx="634" cy="322" r="2" fill="#ffffff" opacity="0.55" />
          </g>
          <path
            d="M 612 312 Q 612 296 628 300 Q 698 318 754 350 Q 768 358 766 374 L 761 426 Q 759 440 745 434 Q 688 410 626 392 Q 612 388 612 372 Z"
            stroke="#ffffff"
            strokeOpacity="0.6"
            strokeWidth="1.05"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
