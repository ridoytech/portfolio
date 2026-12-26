'use client';

import React, { useEffect, useRef, useState } from 'react';

interface OrbitProps {
  portraitUrl: string;
  ownerName: string;
}

type StackCardDef = {
  id: string;
  title: string;
  subtitle: string;
  logo: string;
  yOffset: number;
};

const ICON = (path: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

const STACK_CARDS: StackCardDef[] = [
  { id: 'nextjs', title: 'Next.js', subtitle: 'React Framework', logo: ICON('nextjs/nextjs-original.svg'), yOffset: -54 },
  { id: 'nestjs', title: 'NestJS', subtitle: 'Backend APIs', logo: ICON('nestjs/nestjs-original.svg'), yOffset: 36 },
  { id: 'nodejs', title: 'Node.js', subtitle: 'JS Runtime', logo: ICON('nodejs/nodejs-original.svg'), yOffset: -22 },
  { id: 'typescript', title: 'TypeScript', subtitle: 'Typed JavaScript', logo: ICON('typescript/typescript-original.svg'), yOffset: 52 },
  { id: 'postgresql', title: 'PostgreSQL', subtitle: 'Supabase SQL', logo: ICON('postgresql/postgresql-original.svg'), yOffset: -64 },
  { id: 'prisma', title: 'Prisma', subtitle: 'Type-safe ORM', logo: ICON('prisma/prisma-original.svg'), yOffset: 18 },
  { id: 'php', title: 'PHP', subtitle: 'Web Backend', logo: ICON('php/php-original.svg'), yOffset: -36 },
  { id: 'laravel', title: 'Laravel', subtitle: 'Full-stack PHP', logo: ICON('laravel/laravel-original.svg'), yOffset: 44 },
  { id: 'mysql', title: 'MySQL', subtitle: 'Relational DB', logo: ICON('mysql/mysql-original.svg'), yOffset: -58 },
  { id: 'mongodb', title: 'MongoDB', subtitle: 'NoSQL Database', logo: ICON('mongodb/mongodb-original.svg'), yOffset: 24 },
  { id: 'redis', title: 'Redis', subtitle: 'Cache & Queues', logo: ICON('redis/redis-original.svg'), yOffset: -18 },
  { id: 'docker', title: 'Docker', subtitle: 'Containers', logo: ICON('docker/docker-original.svg'), yOffset: 54 },
  { id: 'git', title: 'Git', subtitle: 'Version Control', logo: ICON('git/git-original.svg'), yOffset: -44 },
];

/**
 * Real-time 3D 360-degree revolving tech-stack carousel around Irfan's portrait
 * featuring all 13 official original Devicon brand SVG logos.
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
    const degPerSecond = 14;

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

  const radiusX = isMobile ? 162 : 332;
  const radiusY = isMobile ? 46 : 78;
  const tiltRad = (-4.5 * Math.PI) / 180;
  const cardWidth = isMobile ? 118 : 148;
  const cardHeight = isMobile ? 42 : 48;
  const stepDeg = 360 / STACK_CARDS.length;

  return (
    <div
      className="relative mx-auto mt-1 h-[380px] w-full max-w-[1000px] sm:h-[435px] md:h-[485px] lg:h-[510px]"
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

      {/* Whisper-subtle elliptical orbital path guide */}
      <svg
        viewBox="0 0 1000 510"
        fill="none"
        className="pointer-events-none absolute inset-0 z-[2] hidden h-full w-full sm:block"
        aria-hidden="true"
      >
        <ellipse
          cx="500"
          cy="288"
          rx="332"
          ry="78"
          transform="rotate(-4.5 500 288)"
          stroke="#dcd9d0"
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeDasharray="3 6"
          fill="none"
        />
      </svg>

      {/* === CENTER UNTOUCHED B&W PORTRAIT (softly fades into pure #FFFFFF at the bottom) === */}
      <div className="pointer-events-none relative z-10 flex h-full w-full items-end justify-center">
        <img
          src={portraitUrl}
          alt={`${ownerName} portrait`}
          className="h-full max-h-[502px] w-auto select-none object-contain object-bottom mix-blend-multiply [filter:contrast(1.06)]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, #000000 0%, #000000 66%, rgba(0,0,0,0.45) 84%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, #000000 0%, #000000 66%, rgba(0,0,0,0.45) 84%, transparent 100%)',
          }}
        />
      </div>
      {/* Safety white bottom feather right above portrait only (below z-20 front orbit cards) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[11] h-28 bg-gradient-to-t from-[#ffffff] via-[#ffffff]/75 to-transparent sm:h-32"
      />

      {/* === 13 REAL-TIME 3D REVOLVING TECH STACK CARDS (Original Logos) === */}
      <div className="pointer-events-none absolute inset-0">
        {STACK_CARDS.map((card, idx) => {
          const baseAngle = idx * stepDeg;
          const theta = ((baseAngle + angleDeg) * Math.PI) / 180;
          const rawX = Math.cos(theta) * radiusX;
          const depth = Math.sin(theta);
          const rawY = depth * radiusY + (isMobile ? card.yOffset * 0.55 : card.yOffset);

          const x = rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
          const y = rawX * Math.sin(tiltRad) + rawY * Math.cos(tiltRad);

          const normDepth = (depth + 1) / 2;
          const scale = isMobile ? 0.66 + normDepth * 0.24 : 0.72 + normDepth * 0.30;
          const opacity = 0.36 + normDepth * 0.62;
          const blurPx = normDepth < 0.42 ? (0.42 - normDepth) * 2.2 : 0;

          const rotY = -Math.cos(theta) * 52;
          const rotZ = Math.cos(theta) * 3.8 * (depth >= 0 ? 1 : -1);

          const isFront = depth >= 0.02;
          const zIndex = isFront ? 20 + Math.round(normDepth * 10) : 3 + Math.round(normDepth * 5);
          const sheenAlpha = 0.64 + normDepth * 0.32;

          return (
            <div
              key={card.id}
              className="pointer-events-auto absolute left-1/2 top-[56%] will-change-transform"
              style={{
                width: cardWidth,
                height: cardHeight,
                marginLeft: -cardWidth / 2,
                marginTop: -cardHeight / 2,
                zIndex,
                opacity,
                filter: blurPx > 0.1 ? `blur(${blurPx.toFixed(2)}px)` : 'none',
                transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) perspective(680px) rotateY(${rotY.toFixed(1)}deg) rotateZ(${rotZ.toFixed(1)}deg) scale(${scale.toFixed(3)})`,
              }}
            >
              <div
                className="flex h-full w-full items-center gap-2 rounded-[14px] border border-white/90 px-2.5 sm:rounded-[16px] sm:px-3"
                style={{
                  background: `linear-gradient(125deg, rgba(255,255,255,${sheenAlpha.toFixed(2)}) 0%, rgba(246,245,241,${(sheenAlpha * 0.92).toFixed(2)}) 62%, rgba(224,222,216,${(sheenAlpha * 0.76).toFixed(2)}) 100%)`,
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  boxShadow: isFront
                    ? '0 14px 28px -16px rgba(17,17,16,0.20), 0 1px 0 rgba(255,255,255,0.92) inset'
                    : '0 6px 14px -12px rgba(17,17,16,0.10)',
                }}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/95 p-1 shadow-[0_1px_4px_rgba(17,17,16,0.08)] sm:h-7 sm:w-7 sm:rounded-lg">
                  <img
                    src={card.logo}
                    alt={`${card.title} logo`}
                    className="h-full w-full object-contain"
                    loading="eager"
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-semibold leading-tight text-[#141413] sm:text-[12px]">
                    {card.title}
                  </p>
                  <p className="hidden truncate text-[9px] leading-tight text-[#5a5954] sm:block">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
