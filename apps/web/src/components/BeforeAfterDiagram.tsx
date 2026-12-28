import React from 'react';
import { ArrowRight, Check, CircleDashed, X } from 'lucide-react';
import Reveal from './Reveal';

export interface BeforeAfterColumn {
  label: string;
  variant: 'before' | 'after' | 'planned';
  items: string[];
}

export interface BeforeAfterData {
  columns: BeforeAfterColumn[];
  caption?: string;
}

export default function BeforeAfterDiagram({ data }: { data?: BeforeAfterData | null }) {
  if (!data || !Array.isArray(data.columns) || data.columns.length === 0) return null;

  const gridCols = data.columns.length >= 3 ? 'md:grid-cols-3' : 'md:grid-cols-2';

  return (
    <div className="mt-5 rounded-2xl border border-[#eceae3] bg-[#fafaf8] p-4 sm:p-5">
      <div className={`grid gap-3.5 ${gridCols}`}>
        {data.columns.map((col, idx) => {
          const isBefore = col.variant === 'before';
          const isAfter = col.variant === 'after';

          return (
            <Reveal key={col.label + idx} delay={idx * 100} variant="up" className="h-full">
              <div
                className={`relative flex h-full flex-col rounded-xl p-4 transition-transform duration-200 hover:-translate-y-0.5 ${
                  isBefore
                    ? 'border border-[#e5e3dc] bg-[#f3f2ed]/80'
                    : isAfter
                      ? 'border border-[#cfc7b8] bg-white shadow-[0_12px_26px_-14px_rgba(17,17,16,0.18)]'
                      : 'border border-dashed border-[#c9c6bd] bg-white/70'
                }`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <p
                    className={`text-[12.5px] font-semibold tracking-tight ${
                      isBefore ? 'text-[#6c6a63]' : 'text-[#111110]'
                    }`}
                  >
                    {col.label}
                  </p>
                  {idx < data.columns.length - 1 && (
                    <span
                      className="ba-arrow-nudge hidden h-5 w-5 items-center justify-center rounded-full border border-[#e5e3dc] bg-white text-[#5f5e59] md:inline-flex"
                      aria-hidden="true"
                    >
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  )}
                </div>

                <ul className="space-y-2.5">
                  {col.items.map((item, i) => (
                    <li
                      key={i}
                      className={`flex items-start gap-2 text-[12.5px] leading-snug ${
                        isBefore ? 'text-[#6c6a63]' : 'text-[#2c2b28]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                          isBefore
                            ? 'bg-[#e5e3dc] text-[#7c7a72]'
                            : isAfter
                              ? 'bg-[#059669] text-white'
                              : 'bg-[#efede7] text-[#5f5e59]'
                        }`}
                      >
                        {isBefore ? (
                          <X className="h-2.5 w-2.5" />
                        ) : isAfter ? (
                          <Check className="h-2.5 w-2.5" />
                        ) : (
                          <CircleDashed className="h-2.5 w-2.5" />
                        )}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>

      {data.caption && (
        <p className="mt-3.5 text-[12px] leading-relaxed text-[#7c7a72]">{data.caption}</p>
      )}
    </div>
  );
}
