import React from 'react';
import { BarChart3, Calendar, Check, FileText, Star, Users } from 'lucide-react';

/**
 * Four original-palette, silky GPU-animated mini-UI metric visuals for the
 * "Leading delivery, hands-on" (#experience) section:
 *   - 0 (1,000+ Students guided) -> Berry Magenta (#db2777)
 *   - 1 (500+ Builds showcased)  -> Electric Cobalt (#2563eb)
 *   - 2 (5,000+ Success stories) -> Bright Aqua-Teal (#0d9488)
 *   - 3 (5.0★ Google reviews)    -> Golden Amber (#d97706)
 */
export default function ExperienceMetricVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <StudentsDotGridVisual />;
    case 1:
      return <BuildsBarChartVisual />;
    case 2:
      return <StoriesTileGridVisual />;
    default:
      return <BookingCalendarVisual />;
  }
}

function StudentsDotGridVisual() {
  const dots = Array.from({ length: 30 }, (_, i) => i);

  return (
    <div
      className="relative flex h-[156px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#fbcfe8] p-3.5"
      style={{
        backgroundColor: '#fff5f9',
        backgroundImage: 'radial-gradient(rgba(219,39,119,0.12) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-[#9d174d]">
          <Users className="h-3 w-3 text-[#db2777]" />
          Students guided
        </span>
        <span className="text-[8.5px] font-medium text-[#be185d]/75">Active intake</span>
      </div>

      <div className="grid grid-cols-10 gap-1.5 py-2">
        {dots.map((d) => (
          <span
            key={d}
            className="exp-dot h-2 w-2 rounded-full bg-[#db2777]"
            style={{ animationDelay: `${(d % 10) * 0.14 + Math.floor(d / 10) * 0.18}s` }}
          />
        ))}
      </div>

      <div className="flex justify-end">
        <span className="inline-flex items-center gap-1 rounded-full bg-[#1a1318] px-2.5 py-0.5 text-[8.5px] font-semibold text-white">
          <Check className="h-2.5 w-2.5 text-[#f472b6]" />
          1,000+ guided
        </span>
      </div>
    </div>
  );
}

function BuildsBarChartVisual() {
  return (
    <div
      className="relative flex h-[156px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#bfdbfe] p-3.5"
      style={{
        backgroundColor: '#f4f8ff',
        backgroundImage: 'radial-gradient(rgba(37,99,235,0.12) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-[#1e40af]">
          <BarChart3 className="h-3 w-3 text-[#2563eb]" />
          Portfolio reach
        </span>
        <span className="text-[8.5px] font-medium text-[#1d4ed8]/75">Before &amp; live</span>
      </div>

      <div className="flex flex-1 items-end justify-center gap-6 px-4 pb-1 pt-3">
        <div className="flex flex-col items-center gap-1.5">
          <span className="exp-bar-before h-9 w-9 rounded-t-lg bg-[#cbd5e1]" />
          <span className="text-[8px] font-medium text-[#64748b]">Offline</span>
        </div>
        <div className="flex flex-col items-center gap-1.5">
          <span className="exp-bar-after h-16 w-9 rounded-t-lg bg-gradient-to-t from-[#1d4ed8] to-[#3b82f6] shadow-[0_8px_18px_-6px_rgba(37,99,235,0.55)]" />
          <span className="text-[8px] font-semibold text-[#1d4ed8]">Live · 500+</span>
        </div>
      </div>

      <div className="h-px w-full bg-[#dbeafe]" aria-hidden="true" />
    </div>
  );
}

function StoriesTileGridVisual() {
  const tiles = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div
      className="relative flex h-[156px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#99f6e4] p-3.5"
      style={{
        backgroundColor: '#f0fdfa',
        backgroundImage: 'radial-gradient(rgba(13,148,136,0.12) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-[#0f766e]">
          <FileText className="h-3 w-3 text-[#0d9488]" />
          Published records
        </span>
        <span className="text-[8.5px] font-medium text-[#0f766e]/75">EN / BN</span>
      </div>

      <div className="grid grid-cols-4 gap-2 py-2">
        {tiles.map((t) => (
          <span
            key={t}
            className="exp-tile flex h-5 items-center justify-center rounded-md border border-[#99f6e4] bg-white shadow-xs"
            style={{ animationDelay: `${(t % 4) * 0.25 + Math.floor(t / 4) * 0.2}s` }}
          >
            <span className="h-1 w-3/5 rounded-full bg-[#0d9488]/65" />
          </span>
        ))}
      </div>

      <div className="flex justify-end">
        <span className="inline-flex items-center gap-1 rounded-full border border-[#99f6e4] bg-white px-2.5 py-0.5 text-[8.5px] font-semibold text-[#0f766e]">
          <span className="svc-live-pulse h-1.5 w-1.5 rounded-full bg-[#0d9488]" />
          Live archive
        </span>
      </div>
    </div>
  );
}

function BookingCalendarVisual() {
  const slots = Array.from({ length: 18 }, (_, i) => i);

  return (
    <div
      className="relative flex h-[156px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#fde68a] p-3.5"
      style={{
        backgroundColor: '#fffbeb',
        backgroundImage: 'radial-gradient(rgba(217,119,6,0.12) 1px, transparent 1px)',
        backgroundSize: '14px 14px',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-[9.5px] font-semibold text-[#b45309]">
          <Calendar className="h-3 w-3 text-[#d97706]" />
          Guest reviews
        </span>
        <span className="inline-flex items-center gap-0.5 text-[8.5px] font-semibold text-[#d97706]">
          <Star className="h-2.5 w-2.5 fill-[#f59e0b] text-[#f59e0b]" />
          5.0
        </span>
      </div>

      <div className="grid grid-cols-6 gap-1.5 py-2">
        {slots.map((s) => {
          const filled = s % 2 === 0 || s % 5 === 0;
          return (
            <span
              key={s}
              className={`h-3.5 rounded-[4px] ${
                filled
                  ? 'exp-slot bg-[#f59e0b]'
                  : 'border border-[#fde68a] bg-white'
              }`}
              style={filled ? { animationDelay: `${s * 0.16}s` } : undefined}
            />
          );
        })}
      </div>

      <div className="flex justify-center">
        <span className="exp-toast inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[8.5px] font-semibold text-[#b45309] shadow-xs ring-1 ring-[#fde68a]">
          <Check className="h-2.5 w-2.5 text-[#d97706]" />
          105 verified reviews
        </span>
      </div>
    </div>
  );
}
