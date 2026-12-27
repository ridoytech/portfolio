import React from 'react';

export function HridoyMark({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {/* Left angled pillar */}
      <polygon points="18,12 34,27 34,73 18,88" />
      {/* Right angled pillar */}
      <polygon points="82,12 66,27 66,73 82,88" />
      {/* Diagonal rising crossbar separated cleanly from left pillar */}
      <polygon points="38.5,58.5 66.5,35 66.5,48.5 38.5,72" />
    </svg>
  );
}

export default function BrandLogo({
  layout = 'inline',
}: {
  layout?: 'inline' | 'stacked';
}) {
  if (layout === 'stacked') {
    return (
      <span className="inline-flex flex-col items-center gap-2 text-[#111110]">
        <HridoyMark className="h-11 w-11" />
        <span className="text-[15px] font-semibold uppercase tracking-[0.34em] leading-none pl-[0.34em]">
          HRIDOY
        </span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-[#111110]">
      <HridoyMark className="h-7 w-7 shrink-0" />
      <span className="text-[14.5px] font-semibold uppercase tracking-[0.26em] leading-none">
        HRIDOY
      </span>
    </span>
  );
}
