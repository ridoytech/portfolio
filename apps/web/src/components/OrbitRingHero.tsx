'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Code2, Cpu, Database, Layers, Sparkles } from 'lucide-react';

interface OrbitProps {
  portraitUrl: string;
  ownerName: string;
}

type OrbitCardDef = {
  id: string;
  kind: 'glass' | 'photo';
  title?: string;
  subtitle?: string;
  badgeBg?: string;
  iconColor?: string;
  icon?: 'cpu' | 'code' | 'layers' | 'db' | 'sparkles';
  image?: string;
  /** Initial angle around the 360° cylinder in degrees (0 = right, 90 = front, 180 = left, 270 = back) */
  baseAngle: number;
  /** Vertical stagger offset in px for natural organic spiral orbit */
  yOffset: number;
  width: number;
  height: number;
};

const ORBIT_CARDS: OrbitCardDef[] = [
  {
    id: 'fullstack',
    kind: 'glass',
    title: 'Full-Stack',
    subtitle: 'Next.js & NestJS',
    badgeBg: '#c4b5fd',
    iconColor: '#ffffff',
    icon: 'code',
    baseAngle: 122, // front-left focal on initial load
    yOffset: 24,
    width: 192,
    height: 66,
  },
  {
    id: 'applied-ai',
    kind: 'glass',
    title: 'Applied AI',
    subtitle: 'RAG & agents',
    badgeBg: '#d9f99d',
    iconColor: '#1f2937',
    icon: 'cpu',
    baseAngle: 168, // upper-left clear of face on initial load
    yOffset: -64,
    width: 170,
    height: 60,
  },
  {
    id: 'mountain',
    kind: 'photo',
    image: '/images/orbit-mountain.jpg',
    baseAngle: 194, // left rim receding slightly behind Applied AI / curving in
    yOffset: 14,
    width: 148,
    height: 98,
  },
  {
    id: 'postgres',
    kind: 'glass',
    title: 'PostgreSQL',
    subtitle: 'Supabase & RLS',
    badgeBg: '#bae6fd',
    iconColor: '#0f172a',
    icon: 'db',
    baseAngle: 242, // back-left/crown behind head
    yOffset: -42,
    width: 168,
    height: 58,
  },
  {
    id: 'craft',
    kind: 'glass',
    title: 'Clean Craft',
    subtitle: 'UI & performance',
    badgeBg: '#e7e5df',
    iconColor: '#111110',
    icon: 'sparkles',
    baseAngle: 298, // back-right behind head
    yOffset: -36,
    width: 166,
    height: 58,
  },
  {
    id: 'architecture',
    kind: 'glass',
    title: 'Architecture',
    subtitle: 'Ideas to systems',
    badgeBg: '#fdba74',
    iconColor: '#ffffff',
    icon: 'layers',
    baseAngle: 16, // right side on initial load
    yOffset: -20,
    width: 174,
    height: 60,
  },
  {
    id: 'moon',
    kind: 'photo',
    image: '/images/orbit-moon.jpg',
    baseAngle: 52, // front-right lower on initial load
    yOffset: 44,
    width: 146,
    height: 92,
  },
];

function CardIcon({ icon, color }: { icon?: OrbitCardDef['icon']; color?: string }) {
  const props = { className: 'h-3.5 w-3.5', style: { color } };
  switch (icon) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'code':
      return <Code2 {...props} />;
    case 'layers':
      return <Layers {...props} />;
    case 'db':
      return <Database {...props} />;
    default:
      return <Sparkles {...props} />;
  }
}

/**
 * True 3D 360-degree cylindrical orbit around Irfan's untouched portrait.
 * - Uses strict dynamic z-index (NO preserve-3d Z-slicing!):
 *     zIndex < 10  => glides cleanly BEHIND Irfan's head/hair
 *     portrait     => locked at zIndex 10
 *     zIndex >= 20 => glides cleanly IN FRONT of Irfan's shoulders/neck
 * - Respects prefers-reduced-motion & pauses gently when hovered.
 */
export default function OrbitRingHero({ portraitUrl, ownerName }: OrbitProps) {
  const [angleDeg, setAngleDeg] = useState(0);
  const pausedRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkSize = () => setIsMobile(window.innerWidth < 640);
    checkSize();
    window.addEventListener('resize', checkSize);
    return () => window.removeEventListener('resize', checkSize);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    // Smooth, calm luxury orbit speed (~22 seconds per full 360° loop)
    const degPerSecond = 16.5;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!pausedRef.current) {
        setAngleDeg((prev) => (prev + degPerSecond * dt) % 360);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Cylinder dimensions (smaller on mobile so nothing overflows horizontally)
  const radiusX = isMobile ? 165 : 300;
  const radiusY = isMobile ? 48 : 82;
  const tiltRad = (-5 * Math.PI) / 180; // subtle editorial tilt

  return (
    <div
      className="relative mx-auto mt-1 h-[380px] w-full max-w-[960px] sm:h-[435px] md:h-[485px] lg:h-[510px]"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      {/* Soft ambient light behind portrait */}
      <div
        className="pointer-events-none absolute bottom-6 left-1/2 z-[1] h-[350px] w-[540px] -translate-x-1/2 rounded-full bg-white/95 blur-3xl"
        aria-hidden="true"
      />

      {/* Whisper-subtle elliptical orbital path guide (behind portrait) */}
      <svg
        viewBox="0 0 960 510"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[2] hidden h-full w-full sm:block"
        aria-hidden="true"
      >
        <ellipse
          cx="480"
          cy="288"
          rx="300"
          ry="82"
          transform="rotate(-5 480 288)"
          stroke="#dcd9d0"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 6"
          fill="none"
        />
      </svg>

      {/* === CENTER UNTOUCHED B&W PORTRAIT (strictly z-10) === */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-end justify-center">
        <img
          src={portraitUrl}
          alt={`${ownerName} portrait`}
          className="h-full max-h-[502px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
        />
      </div>

      {/* === 3D REVOLVING CARDS (strict z-index splits front vs back!) === */}
      <div className="pointer-events-none absolute inset-0">
        {ORBIT_CARDS.map((card) => {
          const theta = ((card.baseAngle + angleDeg) * Math.PI) / 180;
          // cos(theta): -1 (left edge) .. +1 (right edge)
          // sin(theta): -1 (far back behind head) .. +1 (closest front)
          const rawX = Math.cos(theta) * radiusX;
          const depth = Math.sin(theta); // -1 .. +1
          const rawY = depth * radiusY + card.yOffset;

          // Apply slight orbital ring tilt so cards sweep diagonally around the head
          const x = rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
          const y = rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad);

          // Perspective scale & opacity based on real depth (-1 back -> +1 front)
          const normDepth = (depth + 1) / 2; // 0 (back) .. 1 (front)
          const scale = isMobile
            ? 0.62 + normDepth * 0.24
            : 0.72 + normDepth * 0.30; // 0.72 back -> 1.02 front
          const opacity = 0.36 + normDepth * 0.62; // 0.36 back -> 0.98 front
          const blurPx = normDepth < 0.45 ? (0.45 - normDepth) * 2.4 : 0;

          // Tangent 3D rotation around Y axis so each card curves smoothly around the cylinder wall
          // At front (depth=+1, cos=0): rotateY = 0deg (faces viewer)
          // At right (cos=+1): rotateY = -58deg (curves into back right)
          // At left  (cos=-1): rotateY = +58deg (curves into back left)
          const rotY = -Math.cos(theta) * 52;
          const rotZ = Math.cos(theta) * 4.5 * (depth >= 0 ? 1 : -1);

          // Strict z-index layer split around portrait (z-10)
          const isFront = depth >= 0.02;
          const zIndex = isFront ? 20 + Math.round(normDepth * 10) : 3 + Math.round(normDepth * 5);

          // Subtle light-facing frosted sheen
          const sheenAlpha = 0.58 + normDepth * 0.38;

          return (
            <div
              key={card.id}
              className="pointer-events-auto absolute left-1/2 top-[56%] will-change-transform"
              style={{
                width: card.width,
                height: card.height,
                marginLeft: -card.width / 2,
                marginTop: -card.height / 2,
                zIndex,
                opacity,
                filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) perspective(680px) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
                backfaceVisibility: 'visible',
              }}
            >
              {card.kind === 'photo' ? (
                <div
                  className="relative h-full w-full overflow-hidden rounded-[18px] border border-white/80 bg-[#141413]"
                  style={{
                    boxShadow: isFront
                      ? '0 20px 40px -18px rgba(17,17,16,0.34)'
                      : '0 8px 20px -14px rgba(17,17,16,0.16)',
                  }}
                >
                  <img
                    src={card.image}
                    alt=""
                    className="h-full w-full object-cover grayscale contrast-125"
                  />
                  {/* Soft atmospheric edge sheen matching Mindly glass style */}
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        card.id === 'mountain'
                          ? 'linear-gradient(100deg, rgba(250,250,248,0.48) 0%, rgba(255,255,255,0.04) 40%, rgba(17,17,16,0.08) 100%)'
                          : 'radial-gradient(circle at 22% 28%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0) 24%)',
                    }}
                  />
                </div>
              ) : (
                <div
                  className="flex h-full w-full items-center gap-2.5 rounded-[18px] border border-white/90 px-3.5"
                  style={{
                    background: `linear-gradient(125deg, rgba(255,255,255,${sheenAlpha.toFixed(2)}) 0%, rgba(246,245,241,${(sheenAlpha * 0.88).toFixed(2)}) 60%, rgba(220,218,212,${(sheenAlpha * 0.72).toFixed(2)}) 100%)`,
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                    boxShadow: isFront
                      ? '0 18px 36px -18px rgba(17,17,16,0.20), 0 1px 0 rgba(255,255,255,0.9) inset'
                      : '0 8px 18px -14px rgba(17,17,16,0.10)',
                  }}
                >
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg shadow-xs"
                    style={{ backgroundColor: card.badgeBg }}
                  >
                    <CardIcon icon={card.icon} color={card.iconColor} />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold leading-tight text-[#141413]">
                      {card.title}
                    </p>
                    <p className="mt-0.5 truncate text-[9.5px] leading-tight text-[#5a5954]">
                      {card.subtitle}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
