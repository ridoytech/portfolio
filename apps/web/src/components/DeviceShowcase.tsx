import React from 'react';

interface DeviceShowcaseProps {
  title: string;
  badge?: string;
  coverImage?: string;
  desktopImage?: string;
  mobileImage?: string;
  mockupMode?: 'full' | 'device' | string;
  compact?: boolean;
  size?: 'compact' | 'embedded' | 'hero';
  framed?: boolean;
}

/**
 * Cohesive gallery showcase for BOTH pre-rendered mockups and live screenshot pairs:
 * 1) mockupMode === 'full': edge-to-edge pre-rendered Laptop + Phone mockup.
 * 2) device mode: uses the exact matching studio grid background, condensed Bebas Neue
 *    wordmark + accent square dot, true 16:10 laptop frame (zero side cropping!),
 *    and overlapping iPhone frame with real mobile screenshot.
 */
export default function DeviceShowcase({
  title,
  coverImage,
  desktopImage,
  mobileImage,
  mockupMode,
  compact = true,
  size,
  framed = false,
}: DeviceShowcaseProps) {
  const variant: 'compact' | 'embedded' | 'hero' = size || (compact ? 'compact' : 'hero');
  const isCompact = variant === 'compact';
  const isEmbedded = variant === 'embedded';
  const isFullMockup = mockupMode === 'full';
  const laptopSrc = desktopImage || coverImage;
  const phoneSrc = mobileImage || desktopImage || coverImage;
  const upperTitle = title.toUpperCase();

  const frameRadius = framed
    ? 'rounded-[20px] border border-[#eceae3]'
    : isCompact
      ? 'border-b border-[#eceae3]'
      : 'rounded-[28px] border border-[#e7e5df]';

  if (isFullMockup && coverImage) {
    return (
      <div className={`relative overflow-hidden bg-[#fbfbf9] ${frameRadius}`}>
        <img
          src={coverImage}
          alt={`${title} mockup`}
          className={`aspect-[16/10] w-full object-cover object-center transition-transform duration-500 ease-out ${
            isCompact ? 'group-hover:scale-[1.035]' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`mockup-grid-bg relative overflow-hidden ${frameRadius} ${
        isCompact
          ? 'flex aspect-[16/10] flex-col justify-between px-4 pb-0 pt-3'
          : isEmbedded
            ? 'px-5 pb-0 pt-5 sm:px-7 sm:pt-6'
            : 'px-6 pb-0 pt-7 md:px-12 md:pt-10'
      }`}
    >
      {/* Matching studio condensed wordmark + orange square dot */}
      <div className={isCompact ? 'mb-1.5' : isEmbedded ? 'mb-4' : 'mb-5 md:mb-7'}>
        <p
          className={`font-mockup truncate leading-none tracking-[0.015em] text-[#0f0f0e] ${
            isCompact
              ? 'text-[26px] sm:text-[28px]'
              : isEmbedded
                ? 'text-[34px] sm:text-[42px]'
                : 'text-[40px] sm:text-[54px] md:text-[64px]'
          }`}
        >
          {upperTitle}
          <span
            className={`ml-1 inline-block bg-[#f24c1a] align-baseline ${
              isCompact
                ? 'h-[6px] w-[6px]'
                : isEmbedded
                  ? 'h-[8px] w-[8px]'
                  : 'h-[10px] w-[10px] md:h-[12px] md:w-[12px]'
            }`}
          />
        </p>
      </div>

      {/* Exact 16:10 Laptop + Overlapping Phone Frame */}
      <div
        className={`relative mx-auto flex w-full items-end transition-transform duration-500 ease-out ${
          isCompact ? 'justify-start group-hover:scale-[1.02]' : 'justify-start md:px-4'
        }`}
      >
        {/* Laptop Frame */}
        <div
          className={`relative overflow-hidden rounded-t-[10px] border-[4px] border-b-0 border-[#171715] bg-white shadow-[0_24px_48px_-18px_rgba(17,17,16,0.34)] ${
            isCompact
              ? 'aspect-[16/10] w-[82%]'
              : isEmbedded
                ? 'aspect-[16/10] w-[82%] rounded-t-[14px] border-[6px] border-b-0'
                : 'aspect-[16/10] w-[80%] max-w-[780px] rounded-t-[16px] border-[7px] border-b-0 md:border-[8px]'
          }`}
        >
          <span
            className="absolute left-1/2 top-1 z-10 h-1 w-1 -translate-x-1/2 rounded-full bg-[#5f5e59]/55"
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

        {/* Overlapping Phone Frame with Real Mobile Screenshot */}
        <div
          className={`absolute bottom-0 z-20 overflow-hidden rounded-t-[16px] border-[4px] border-b-0 border-[#171715] bg-white shadow-[0_22px_40px_-14px_rgba(17,17,16,0.42)] ${
            isCompact
              ? 'right-0 h-[86%] w-[72px]'
              : isEmbedded
                ? 'right-1 h-[82%] w-[112px] rounded-t-[22px] border-[5px] border-b-0 sm:right-2 sm:w-[138px]'
                : 'right-1 h-[82%] w-[108px] rounded-t-[26px] border-[6px] border-b-0 sm:right-4 sm:w-[162px] md:right-8 md:w-[196px]'
          }`}
        >
          <span
            className={`absolute left-1/2 top-1.5 z-10 -translate-x-1/2 rounded-full bg-[#171715] ${
              isCompact ? 'h-1.5 w-6' : 'h-2 w-10 md:h-2.5 md:w-12'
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

        {/* Subtle aluminum laptop base deck */}
        <div
          className={`pointer-events-none absolute bottom-0 left-0 right-14 h-[4px] rounded-t-sm bg-gradient-to-b from-[#e4e2dc] to-[#a7a49c] ${
            isCompact ? '' : 'left-2 right-24 h-[7px] md:left-4 md:h-[9px]'
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
