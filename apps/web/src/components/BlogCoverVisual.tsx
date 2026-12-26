import React from 'react';
import { Check, Database, Lock, Search, Sparkles } from 'lucide-react';

interface BlogCoverVisualProps {
  slug: string;
  title: string;
  category: string;
  coverImageUrl?: string;
  size?: 'card' | 'hero';
}

interface CoverConfig {
  eyebrow: string;
  line1: string;
  line2: string;
  dotColor: string;
  bgColor: string;
  borderColor: string;
  gridColor: string;
  diagram: 'tenants' | 'rag' | 'editorial';
}

const COVER_MAP: Record<string, CoverConfig> = {
  'nestjs-supabase-clean-architecture': {
    eyebrow: 'NESTJS · SECURITY',
    line1: 'One schema,',
    line2: 'many tenants.',
    dotColor: '#2563eb',
    bgColor: '#f4f8ff',
    borderColor: '#bfdbfe',
    gridColor: 'rgba(37,99,235,0.065)',
    diagram: 'tenants',
  },
  'postgres-pgvector-hybrid-rag': {
    eyebrow: 'POSTGRESQL · AI',
    line1: 'Hybrid search,',
    line2: 'inside Postgres.',
    dotColor: '#0d9488',
    bgColor: '#f0fdfa',
    borderColor: '#99f6e4',
    gridColor: 'rgba(13,148,136,0.07)',
    diagram: 'rag',
  },
  'calm-editorial-ui-engineering': {
    eyebrow: 'DESIGN · FRONTEND',
    line1: 'Calm UI',
    line2: 'wins attention.',
    dotColor: '#db2777',
    bgColor: '#fff5f9',
    borderColor: '#fbcfe8',
    gridColor: 'rgba(219,39,119,0.06)',
    diagram: 'editorial',
  },
};

export function getBlogAccent(category: string, slug?: string) {
  if (slug && COVER_MAP[slug]) {
    const d = COVER_MAP[slug].diagram;
    if (d === 'tenants') return { hex: '#2563eb', text: 'text-[#1d4ed8]', dot: 'bg-[#2563eb]', pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]' };
    if (d === 'rag') return { hex: '#0d9488', text: 'text-[#0f766e]', dot: 'bg-[#0d9488]', pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]' };
    return { hex: '#db2777', text: 'text-[#be185d]', dot: 'bg-[#db2777]', pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]' };
  }
  const c = category.toLowerCase();
  if (c.includes('nest') || c.includes('back')) return { hex: '#2563eb', text: 'text-[#1d4ed8]', dot: 'bg-[#2563eb]', pill: 'border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8]' };
  if (c.includes('post') || c.includes('ai')) return { hex: '#0d9488', text: 'text-[#0f766e]', dot: 'bg-[#0d9488]', pill: 'border-[#99f6e4] bg-[#f0fdfa] text-[#0f766e]' };
  return { hex: '#db2777', text: 'text-[#be185d]', dot: 'bg-[#db2777]', pill: 'border-[#fbcfe8] bg-[#fdf2f8] text-[#be185d]' };
}

export default function BlogCoverVisual({
  slug,
  title,
  category,
  coverImageUrl,
  size = 'card',
}: BlogCoverVisualProps) {
  const cfg = COVER_MAP[slug];
  const isHero = size === 'hero';

  if (!cfg && coverImageUrl) {
    return (
      <div className={`overflow-hidden border border-[#eceae3] bg-[#fafaf8] ${isHero ? 'rounded-[24px]' : 'rounded-[18px]'}`}>
        <img
          src={coverImageUrl}
          alt={title}
          className={`w-full object-cover ${isHero ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}
        />
      </div>
    );
  }

  const c = cfg || {
    eyebrow: category.toUpperCase(),
    line1: title.split(' ').slice(0, 2).join(' '),
    line2: title.split(' ').slice(2, 4).join(' ') + '.',
    dotColor: '#2563eb',
    bgColor: '#f4f8ff',
    borderColor: '#bfdbfe',
    gridColor: 'rgba(37,99,235,0.065)',
    diagram: 'tenants' as const,
  };

  return (
    <div
      className={`relative grid items-center overflow-hidden border ${
        isHero
          ? 'min-h-[300px] gap-8 rounded-[26px] p-7 sm:min-h-[360px] sm:p-10 md:grid-cols-12 md:p-12'
          : 'aspect-[16/10] grid-cols-12 gap-3 rounded-[18px] p-4'
      }`}
      style={{
        backgroundColor: c.bgColor,
        borderColor: c.borderColor,
        backgroundImage: `linear-gradient(to right, ${c.gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${c.gridColor} 1px, transparent 1px)`,
        backgroundSize: isHero ? '28px 28px' : '18px 18px',
      }}
    >
      {/* Left Headline Side */}
      <div className={`flex h-full flex-col justify-between ${isHero ? 'md:col-span-6' : 'col-span-6'}`}>
        <div>
          <p
            className={`font-semibold uppercase tracking-[0.12em] ${
              isHero ? 'text-[11px]' : 'text-[8px]'
            }`}
            style={{ color: c.dotColor }}
          >
            {c.eyebrow}
          </p>
          <p
            className={`font-editorial mt-2 font-normal leading-[1.0] tracking-[-0.015em] text-[#111110] ${
              isHero ? 'text-[46px] sm:text-[62px]' : 'text-[22px] sm:text-[24px]'
            }`}
          >
            {c.line1}
            <br />
            {c.line2.replace(/\.$/, '')}
            <span style={{ color: c.dotColor }}>.</span>
          </p>
        </div>

        <p className={`text-[#6c6a63] ${isHero ? 'mt-8 text-[13px]' : 'text-[8.5px]'}`}>
          <span className="font-semibold text-[#111110]">Irfan.</span>{' '}
          <span className="opacity-80">irfanhasan.xyz/blog</span>
        </p>
      </div>

      {/* Right Crisp White Diagram Card */}
      <div className={`flex h-full items-center justify-center ${isHero ? 'md:col-span-6' : 'col-span-6'}`}>
        <div
          className={`flex w-full items-center justify-center rounded-2xl border bg-white shadow-[0_18px_38px_-22px_rgba(17,17,16,0.22)] ${
            isHero ? 'h-full min-h-[230px] p-6 sm:p-8' : 'h-full p-2.5'
          }`}
          style={{ borderColor: c.borderColor }}
        >
          {c.diagram === 'tenants' && <TenantsDiagram isHero={isHero} />}
          {c.diagram === 'rag' && <RagDiagram isHero={isHero} />}
          {c.diagram === 'editorial' && <EditorialDiagram isHero={isHero} />}
        </div>
      </div>
    </div>
  );
}

function TenantsDiagram({ isHero }: { isHero: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-between gap-2">
      <span className={`rounded-md border border-[#bfdbfe] bg-[#eff6ff] font-semibold text-[#1d4ed8] ${isHero ? 'px-4 py-1.5 text-[12px]' : 'px-2 py-0.5 text-[7.5px]'}`}>
        Tenant A
      </span>

      <div className="flex w-full items-center justify-center gap-2">
        <Lock className={`text-[#2563eb] ${isHero ? 'h-4 w-4' : 'h-2.5 w-2.5'}`} />
        <div className={`flex flex-col items-center justify-center rounded-xl border-2 border-[#2563eb] bg-[#eff6ff] ${isHero ? 'px-5 py-3.5' : 'px-2.5 py-1.5'}`}>
          <Database className={`text-[#1d4ed8] ${isHero ? 'h-5 w-5' : 'h-3 w-3'}`} />
          <span className={`mt-1 font-semibold text-[#1e3a8a] ${isHero ? 'text-[11px]' : 'text-[6.5px]'}`}>
            PostgreSQL
          </span>
        </div>
        <Lock className={`text-[#2563eb] ${isHero ? 'h-4 w-4' : 'h-2.5 w-2.5'}`} />
      </div>

      <div className="flex w-full items-center justify-between gap-1.5">
        <span className={`rounded-md border border-[#bfdbfe] bg-[#eff6ff] font-semibold text-[#1d4ed8] ${isHero ? 'px-3 py-1.5 text-[12px]' : 'px-1.5 py-0.5 text-[7px]'}`}>
          Tenant B
        </span>
        <span className={`rounded-md border border-[#bfdbfe] bg-[#eff6ff] font-semibold text-[#1d4ed8] ${isHero ? 'px-3 py-1.5 text-[12px]' : 'px-1.5 py-0.5 text-[7px]'}`}>
          Tenant C
        </span>
      </div>
    </div>
  );
}

function RagDiagram({ isHero }: { isHero: boolean }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2.5">
      <div className="grid w-full grid-cols-2 gap-1.5">
        <div className={`flex items-center justify-center gap-1 rounded-lg border border-[#99f6e4] bg-[#f0fdfa] font-semibold text-[#0f766e] ${isHero ? 'py-2.5 text-[12px]' : 'py-1.5 text-[7px]'}`}>
          <Search className={isHero ? 'h-3.5 w-3.5' : 'h-2 w-2'} />
          BM25
        </div>
        <div className={`flex items-center justify-center gap-1 rounded-lg border border-[#99f6e4] bg-[#f0fdfa] font-semibold text-[#0f766e] ${isHero ? 'py-2.5 text-[12px]' : 'py-1.5 text-[7px]'}`}>
          <Sparkles className={isHero ? 'h-3.5 w-3.5' : 'h-2 w-2'} />
          pgvector
        </div>
      </div>

      <span className={`w-px bg-[#0d9488] ${isHero ? 'h-5' : 'h-2.5'}`} />

      <div className={`flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#0d9488] font-semibold text-white shadow-sm ${isHero ? 'py-3 text-[12.5px]' : 'py-1.5 text-[7.5px]'}`}>
        <Check className={isHero ? 'h-4 w-4' : 'h-2.5 w-2.5'} />
        Cited SQL Rank
      </div>
    </div>
  );
}

function EditorialDiagram({ isHero }: { isHero: boolean }) {
  return (
    <div className="flex h-full w-full flex-col justify-between gap-2">
      <div className="flex items-end justify-between gap-2">
        <span className={`font-editorial leading-none text-[#be185d] ${isHero ? 'text-[52px]' : 'text-[26px]'}`}>
          Aa
        </span>
        <div className={`flex items-end gap-1 ${isHero ? 'h-12' : 'h-6'}`}>
          <span className={`rounded-t bg-[#fbcfe8] ${isHero ? 'h-4 w-3' : 'h-2 w-1.5'}`} />
          <span className={`rounded-t bg-[#f472b6] ${isHero ? 'h-7 w-3' : 'h-3.5 w-1.5'}`} />
          <span className={`rounded-t bg-[#db2777] ${isHero ? 'h-12 w-3' : 'h-6 w-1.5'}`} />
        </div>
      </div>

      <svg viewBox="0 0 100 32" className="w-full overflow-visible">
        <path
          d="M 4 28 C 32 28, 44 6, 96 6"
          fill="none"
          stroke="#db2777"
          strokeWidth={isHero ? '3' : '2.5'}
          strokeLinecap="round"
        />
        <circle cx="96" cy="6" r={isHero ? '4' : '3'} fill="#db2777" />
      </svg>

      <div className="flex items-center gap-1">
        {['#111110', '#db2777', '#2563eb', '#0d9488'].map((hex) => (
          <span
            key={hex}
            className={`rounded-sm ${isHero ? 'h-3.5 w-3.5' : 'h-2 w-2'}`}
            style={{ backgroundColor: hex }}
          />
        ))}
        <span className={`ml-auto font-semibold text-[#be185d] ${isHero ? 'text-[10.5px]' : 'text-[6.5px]'}`}>
          AA contrast
        </span>
      </div>
    </div>
  );
}
