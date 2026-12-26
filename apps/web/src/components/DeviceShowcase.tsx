import React from 'react';

interface DeviceShowcaseProps {
  title: string;
  badge?: string;
  coverImage?: string;
  desktopImage?: string;
  mobileImage?: string;
  mockupMode?: 'full' | 'device' | string;
  compact?: boolean;
}

/**
 * Supports TWO clean visual modes:
 * 1) mockupMode === 'full': displays a pre-rendered Laptop + Phone mockup image directly
 *    (zero ugly double-laptop bezels!) with an optional top-right dark pill badge.
 * 2) device mode: renders real desktop screenshot inside the laptop frame AND real mobile
 *    screenshot inside the phone frame!
 */
export default function DeviceShowcase({
  title,
  badge,
  coverImage,
  desktopImage,
  mobileImage,
  mockupMode,
  compact = true,
}: DeviceShowcaseProps) {
  const isFullMockup = mockupMode === 'full';
  const laptopSrc = desktopImage || coverImage;
  const phoneSrc = mobileImage || desktopImage || coverImage;
  const upperTitle = title.toUpperCase();

  if (isFullMockup && coverImage) {
    return (
      <div
        className={`relative overflow-hidden border-b border-[#eceae3] bg-[#f7f6f2] ${
          compact ? '' : 'rounded-[28px] border'
        }`}
      >
        <img
          src={coverImage}
          alt={`${title} mockup`}
          className={`w-full object-cover object-center transition-transform duration-500 ${
            compact ? 'aspect-[16/10] group-hover:scale-[1.02]' : 'aspect-[16/10]'
          }`}
        />
        {badge && compact && (
          <span className="absolute right-3.5 top-3.5 rounded-full bg-[#111110] px-2.5 py-1 text-[10.5px] font-medium text-white shadow-xs">
            {badge}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border-b border-[#eceae3] bg-[#f5f4f0] ${
        compact
          ? 'flex aspect-[16/10] flex-col justify-between px-5 pb-0 pt-4'
          : 'rounded-[28px] border px-6 pb-0 pt-8 md:px-12 md:pt-10'
      }`}
    >
      {/* Top wordmark + optional pill badge */}
      <div className="mb-2 flex items-center justify-between gap-2">
        <p
          className={`truncate font-black tracking-[-0.04em] text-[#111110] ${
            compact ? 'text-[17px]' : 'text-[28px] md:text-[42px]'
          }`}
        >
          {upperTitle}
          <span className="ml-0.5 inline-block h-[0.22em] w-[0.22em] bg-[#111110] align-baseline" />
        </p>
        {badge && compact && (
          <span className="shrink-0 rounded-full bg-[#111110] px-2.5 py-1 text-[10.5px] font-medium text-white">
            {badge}
          </span>
        )}
      </div>

      {/* Overlapping Laptop + Real Mobile Screenshot Frame */}
      <div
        className={`relative mx-auto flex w-full items-end justify-center ${
          compact ? 'flex-1 pt-1' : 'h-[280px] pt-4 sm:h-[380px] md:h-[440px]'
        }`}
      >
        {/* Laptop Frame */}
        <div
          className={`relative overflow-hidden rounded-t-xl border-[5px] border-b-0 border-[#171715] bg-white shadow-[0_24px_48px_-20px_rgba(17,17,16,0.32)] ${
            compact
              ? 'mr-8 h-[92%] w-[82%]'
              : 'mr-12 h-[92%] w-[82%] rounded-t-2xl border-[8px] border-b-0 md:mr-20'
          }`}
        >
          <span
            className="absolute left-1/2 top-1 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-[#5f5e59]/60"
            aria-hidden="true"
          />
          {laptopSrc ? (
            <img
              src={laptopSrc}
              alt={`${title} desktop view`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-[#fafaf8] text-[12px] text-[#8e8c84]">
              {title}
            </div>
          )}
        </div>

        {/* Overlapping Phone Frame with REAL Mobile Screenshot */}
        <div
          className={`absolute bottom-0 right-1 z-20 overflow-hidden rounded-t-[18px] border-[4px] border-b-0 border-[#171715] bg-white shadow-[0_24px_44px_-16px_rgba(17,17,16,0.38)] ${
            compact
              ? 'h-[84%] w-[78px]'
              : 'right-4 h-[80%] w-[124px] rounded-t-[26px] border-[6px] border-b-0 sm:w-[162px] md:right-10 md:w-[190px]'
          }`}
        >
          <span
            className={`absolute left-1/2 top-1.5 z-10 -translate-x-1/2 rounded-full bg-[#171715] ${
              compact ? 'h-1.5 w-6' : 'h-2.5 w-12'
            }`}
            aria-hidden="true"
          />
          {phoneSrc ? (
            <img
              src={phoneSrc}
              alt={`${title} mobile view`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="h-full w-full bg-[#fafaf8]" />
          )}
        </div>

        {/* Subtle laptop base lip */}
        <div
          className={`pointer-events-none absolute bottom-0 left-2 right-12 h-[5px] rounded-t-sm bg-gradient-to-b from-[#d8d6cf] to-[#9b9991] ${
            compact ? '' : 'left-6 right-24 h-[9px]'
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
