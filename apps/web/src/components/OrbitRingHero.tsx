'use client';

import React from 'react';

interface OrbitProps {
  portraitUrl: string;
  ownerName: string;
}

/**
 * True curved-cylinder SVG orbit ring inspired by the Mindly hero reference.
 * Back layer (z-5) sits BEHIND the untouched B&W portrait (z-10);
 * Front layer (z-20) sits IN FRONT with genuine cubic-Bezier curved edges,
 * delicate frosted-glass gradients, specular rim highlights, and real B&W photos.
 */
export default function OrbitRingHero({ portraitUrl, ownerName }: OrbitProps) {
  return (
    <div className="relative mx-auto mt-1 h-[380px] w-full max-w-[940px] sm:h-[430px] md:h-[480px] lg:h-[500px]">
      {/* Soft luminous halo behind portrait so frosted curved glass reads cleanly */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 z-[1] h-[340px] w-[560px] -translate-x-1/2 rounded-full bg-white/90 blur-3xl"
        aria-hidden="true"
      />

      {/* === BACK CURVED RING LAYER (z-5: strictly behind portrait) === */}
      <svg
        viewBox="0 0 920 490"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[5] hidden h-full w-full sm:block"
        aria-hidden="true"
      >
        <defs>
          <clipPath id="clipCard1">
            <path d="M 108 168 Q 108 148 124 142 Q 168 128 212 122 Q 226 121 224 139 L 210 248 Q 208 265 191 268 Q 148 276 118 286 Q 104 290 105 271 Z" />
          </clipPath>
          <clipPath id="clipSliver">
            <path d="M 678 134 Q 694 128 712 138 Q 736 152 752 178 Q 760 192 758 208 L 750 270 Q 748 286 732 280 Q 704 268 680 256 Q 668 250 670 234 Z" />
          </clipPath>
          <linearGradient id="sliverFade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6b6b66" stopOpacity="0.65" />
            <stop offset="45%" stopColor="#262624" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#e8e6e1" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id="card1Veil" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#fafaf8" stopOpacity="0.68" />
            <stop offset="65%" stopColor="#f4f3ef" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.72" />
          </linearGradient>
          <linearGradient id="card7Glass" x1="0" y1="0" x2="0.9" y2="1">
            <stop offset="0%" stopColor="#f5f4f0" stopOpacity="0.90" />
            <stop offset="55%" stopColor="#dcdad4" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#fafaf8" stopOpacity="0.25" />
          </linearGradient>
          <linearGradient id="ghostFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#f2f1ed" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Subtle bottom-left ghost glass plate */}
        <path
          d="M 192 372 Q 192 356 208 352 L 284 334 Q 298 331 298 347 L 298 446 Q 298 462 284 466 L 208 480 Q 192 483 192 467 Z"
          fill="url(#ghostFade)"
          opacity="0.55"
        />

        {/* Subtle bottom-right ghost glass plate */}
        <path
          d="M 550 388 Q 550 372 566 375 L 640 388 Q 654 391 654 407 L 654 474 Q 654 486 640 486 L 566 486 Q 550 486 550 470 Z"
          fill="url(#ghostFade)"
          opacity="0.48"
        />

        {/* [1] Far-left upper curved landscape slice (peeking gracefully left of Mountain & Applied AI!) */}
        <g transform="translate(-26, 4)">
          <g clipPath="url(#clipCard1)">
            <image
              href="/images/orbit-mountain.jpg"
              x="92"
              y="105"
              width="175"
              height="200"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.48"
            />
            <rect x="92" y="105" width="175" height="200" fill="url(#card1Veil)" />
          </g>
          <path
            d="M 108 168 Q 108 148 124 142 Q 168 128 212 122 Q 226 121 224 139 L 210 248 Q 208 265 191 268 Q 148 276 118 286 Q 104 290 105 271 Z"
            stroke="#ffffff"
            strokeOpacity="0.9"
            strokeWidth="1.2"
            fill="none"
          />
        </g>

        {/* [7] Upper-right curved frosted translucent glass plate */}
        <path
          d="M 564 84 Q 564 66 582 70 Q 624 80 658 98 Q 674 106 672 124 L 664 202 Q 662 218 646 212 Q 608 198 574 192 Q 558 189 560 172 Z"
          fill="url(#card7Glass)"
          stroke="#ffffff"
          strokeOpacity="0.88"
          strokeWidth="1.2"
        />

        {/* Right outer curved receding card (sleek Mindly slate-glass depth!) */}
        <g>
          <g clipPath="url(#clipSliver)">
            <image
              href="/images/orbit-moon.jpg"
              x="662"
              y="122"
              width="110"
              height="172"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.72"
            />
            <rect x="662" y="122" width="110" height="172" fill="url(#sliverFade)" />
          </g>
          <path
            d="M 678 134 Q 694 128 712 138 Q 736 152 752 178 Q 760 192 758 208 L 750 270 Q 748 286 732 280 Q 704 268 680 256 Q 668 250 670 234 Z"
            stroke="#ffffff"
            strokeOpacity="0.75"
            strokeWidth="1.1"
            fill="none"
          />
        </g>
      </svg>

      {/* === CENTER UNTOUCHED B&W PORTRAIT (z-10) === */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-end justify-center">
        <img
          src={portraitUrl}
          alt={`${ownerName} portrait`}
          className="h-full max-h-[485px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
        />
      </div>

      {/* === FRONT CURVED RING LAYER (z-20: true bent-glass cylinder ribbons!) === */}
      <svg
        viewBox="0 0 920 490"
        fill="none"
        className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full sm:block"
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Soft ambient glass elevation (delicate, NEVER clunky dark drop shadow!) */}
          <filter id="glassSoftShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#111110" floodOpacity="0.10" />
          </filter>
          <filter id="photoSoftShadow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#111110" floodOpacity="0.18" />
          </filter>

          {/* Clip paths for true curved B&W photos */}
          <clipPath id="clipMountain">
            <path d="M 102 278 Q 100 260 116 250 Q 190 212 276 196 Q 294 192 292 212 L 284 316 Q 282 334 265 340 Q 188 368 118 398 Q 102 404 102 384 Z" />
          </clipPath>
          <clipPath id="clipMoon">
            <path d="M 596 312 Q 596 296 612 300 Q 684 316 742 346 Q 756 353 754 370 L 748 432 Q 746 446 732 440 Q 674 416 610 400 Q 594 396 595 380 Z" />
          </clipPath>

          {/* Translucent frosted glass gradients — bright frosted edge melting into smoky glass! */}
          <linearGradient id="glassApplied" x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.93" />
            <stop offset="52%" stopColor="#f5f5f2" stopOpacity="0.78" />
            <stop offset="100%" stopColor="#cfcdc7" stopOpacity="0.62" />
          </linearGradient>

          <linearGradient id="glassFullStack" x1="0" y1="0" x2="1" y2="0.75">
            <stop offset="0%" stopColor="#f4f3ef" stopOpacity="0.94" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.86" />
            <stop offset="100%" stopColor="#c9c7c1" stopOpacity="0.74" />
          </linearGradient>

          <linearGradient id="glassArch" x1="1" y1="0" x2="0" y2="0.7">
            <stop offset="0%" stopColor="#f2f1ed" stopOpacity="0.88" />
            <stop offset="48%" stopColor="#ffffff" stopOpacity="0.90" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.78" />
          </linearGradient>

          <linearGradient id="mountainMist" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.52" />
            <stop offset="28%" stopColor="#ffffff" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#111110" stopOpacity="0.04" />
          </linearGradient>

          <linearGradient id="rimSpecular" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#dcdad2" stopOpacity="0.6" />
          </linearGradient>
        </defs>

        {/* [2] LEFT-LOWER REAL B&W MOUNTAIN PHOTO — true curved parabolic cylinder slice */}
        <g filter="url(#photoSoftShadow)">
          <g clipPath="url(#clipMountain)">
            <image
              href="/images/orbit-mountain.jpg"
              x="92"
              y="188"
              width="216"
              height="220"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect x="92" y="188" width="216" height="220" fill="url(#mountainMist)" />
          </g>
          <path
            d="M 102 278 Q 100 260 116 250 Q 190 212 276 196 Q 294 192 292 212 L 284 316 Q 282 334 265 340 Q 188 368 118 398 Q 102 404 102 384 Z"
            stroke="#ffffff"
            strokeOpacity="0.88"
            strokeWidth="1.25"
            fill="none"
          />
        </g>

        {/* [3] UPPER-LEFT CURVED FROSTED CARD — Applied AI (shifted clear of nose & glasses!) */}
        <g filter="url(#glassSoftShadow)" transform="translate(-54, -2)">
          <path
            d="M 164 134 Q 164 114 182 108 Q 262 84 342 74 Q 360 72 359 90 L 357 154 Q 357 172 339 175 Q 260 186 182 212 Q 164 218 164 200 Z"
            fill="url(#glassApplied)"
            stroke="url(#rimSpecular)"
            strokeWidth="1.25"
          />
          <foreignObject x="174" y="96" width="180" height="84">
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
                  boxShadow: '0 2px 6px rgba(17,17,16,0.08)',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#1f2937" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <rect x="9" y="9" width="6" height="6" />
                  <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#111110', lineHeight: 1.15 }}>
                  Applied AI
                </div>
                <div style={{ fontSize: 10.5, color: '#56554f', lineHeight: 1.25, marginTop: 2 }}>
                  RAG &amp; grounded agents
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [4] LOWER-LEFT FOCAL CURVED FROSTED CARD — Full-Stack (Lavender badge!) */}
        <g filter="url(#glassSoftShadow)">
          <path
            d="M 224 294 Q 224 274 243 271 Q 332 254 424 248 Q 444 247 444 267 L 444 334 Q 444 353 424 355 Q 332 362 243 380 Q 224 384 224 364 Z"
            fill="url(#glassFullStack)"
            stroke="url(#rimSpecular)"
            strokeWidth="1.35"
          />
          <foreignObject x="236" y="274" width="202" height="84">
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
                  boxShadow: '0 2px 8px rgba(17,17,16,0.08)',
                }}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: '#111110', lineHeight: 1.15 }}>
                  Full-Stack
                </div>
                <div style={{ fontSize: 11, color: '#53524d', lineHeight: 1.25, marginTop: 2 }}>
                  Next.js, NestJS &amp; Postgres
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [6] RIGHT UPPER CURVED FROSTED CARD — Architecture (Amber badge, sloping down-right!) */}
        <g filter="url(#glassSoftShadow)">
          <path
            d="M 594 196 Q 594 178 612 181 Q 690 194 756 220 Q 772 226 770 244 L 764 304 Q 762 320 746 314 Q 684 290 610 278 Q 594 275 594 257 Z"
            fill="url(#glassArch)"
            stroke="url(#rimSpecular)"
            strokeWidth="1.25"
          />
          <foreignObject x="600" y="206" width="164" height="86">
            <div
              style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                alignItems: 'center',
                gap: '9px',
                padding: '0 8px',
                transform: 'rotate(11deg) skewY(2deg)',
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
                  boxShadow: '0 2px 6px rgba(17,17,16,0.08)',
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: '#111110', lineHeight: 1.15 }}>
                  Architecture
                </div>
                <div style={{ fontSize: 10, color: '#56554f', lineHeight: 1.25, marginTop: 2 }}>
                  Ideas turned into systems
                </div>
              </div>
            </div>
          </foreignObject>
        </g>

        {/* [5] RIGHT LOWER REAL B&W CRESCENT MOON — exact parallel curve directly under Architecture! */}
        <g filter="url(#photoSoftShadow)">
          <g clipPath="url(#clipMoon)">
            <image
              href="/images/orbit-moon.jpg"
              x="588"
              y="290"
              width="178"
              height="162"
              preserveAspectRatio="xMidYMid slice"
            />
          </g>
          <path
            d="M 596 312 Q 596 296 612 300 Q 684 316 742 346 Q 756 353 754 370 L 748 432 Q 746 446 732 440 Q 674 416 610 400 Q 594 396 595 380 Z"
            stroke="#ffffff"
            strokeOpacity="0.62"
            strokeWidth="1.15"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
