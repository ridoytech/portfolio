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
  flushTop?: boolean;
  dotColor?: string;
}

/**
 * Unified studio showcase matching our pre-rendered mockup artwork:
 * - mockupMode === 'full': renders pre-built Laptop + Phone mockup cleanly at 16:10.
 * - device mode: renders real 16:10 desktop + real mobile screenshots side-by-side
 *   (non-overlapping, phone slightly shorter than laptop) floating over the exact
 *   matching studio graph grid with Bebas Neue wordmark + signature orange accent dot.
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
  flushTop = false,
  dotColor = '#06b6d4',
}: DeviceShowcaseProps) {
  const variant: 'compact' | 'embedded' | 'hero' = size || (compact ? 'compact' : 'hero');
  const isCompact = variant === 'compact';
  const isEmbedded = variant === 'embedded';
  const isFullMockup = mockupMode === 'full';
  const laptopSrc = desktopImage || coverImage;
  const phoneSrc = mobileImage || desktopImage || coverImage;
  const upperTitle = title.toUpperCase();

  const frameRadius = flushTop
    ? 'border-b border-[#eceae3]'
    : framed
      ? 'rounded-[20px] border border-[#111110]/[0.07]'
      : isCompact
        ? 'border-b border-[#eceae3]'
        : 'rounded-[28px] border border-[#e7e5df]';

  if (isFullMockup && coverImage) {
    return (
      <div className={`relative overflow-hidden bg-[#fbfbf9] ${frameRadius}`}>
        <img
          src={coverImage}
          alt={`${title} mockup`}
          className={`aspect-[16/10] w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isCompact ? 'group-hover:scale-[1.03]' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`mockup-grid-bg relative overflow-hidden ${frameRadius} ${
        isCompact
          ? 'flex aspect-[16/10] flex-col justify-between px-4 pb-3.5 pt-3.5 sm:px-5 sm:pb-4 sm:pt-4'
          : isEmbedded
            ? 'flex flex-col justify-between px-6 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-6'
            : 'flex flex-col justify-between px-6 pb-8 pt-7 md:px-12 md:pb-10 md:pt-10'
      }`}
    >
      {/* Matching studio condensed wordmark + orange square dot */}
      <div className={isCompact ? 'mb-2' : isEmbedded ? 'mb-5' : 'mb-7 md:mb-8'}>
        <p
          className={`font-mockup truncate leading-none tracking-[0.015em] text-[#0f0f0e] ${
            isCompact
              ? 'text-[26px] xl:text-[29px]'
              : isEmbedded
                ? 'text-[36px] sm:text-[44px]'
                : 'text-[42px] sm:text-[56px] md:text-[64px]'
          }`}
        >
          {upperTitle}
          <span
            style={{ backgroundColor: dotColor }}
            className={`ml-1 inline-block align-baseline ${
              isCompact
                ? 'h-[6px] w-[6px]'
                : isEmbedded
                  ? 'h-[8px] w-[8px]'
                  : 'h-[10px] w-[10px] md:h-[12px] md:w-[12px]'
            }`}
          />
        </p>
      </div>

      {/* Side-by-side non-overlapping floating Laptop + Phone pair */}
      <div
        className={`relative mx-auto flex w-full flex-1 items-end justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCompact
            ? 'gap-2.5 sm:gap-3 group-hover:scale-[1.02]'
            : isEmbedded
              ? 'gap-4 sm:gap-5'
              : 'max-w-[92%] gap-5 md:gap-7'
        }`}
      >
        {/* Floating Laptop Group */}
        <div
          className={`relative flex flex-col items-center ${
            isCompact ? 'w-[74%]' : isEmbedded ? 'w-[74%]' : 'w-[74%] max-w-[700px]'
          }`}
        >
          <div
            className={`relative aspect-[16/10] w-full overflow-hidden border-[#171715] bg-white shadow-[0_22px_42px_-18px_rgba(17,17,16,0.3)] ${
              isCompact
                ? 'rounded-t-[8px] border-[4px] border-b-[3px]'
                : isEmbedded
                  ? 'rounded-t-[13px] border-[6px] border-b-[4px]'
                  : 'rounded-t-[16px] border-[7px] border-b-[4px] md:border-[8px]'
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
          {/* Floating aluminum base lip */}
          <div
            className={`w-[108%] rounded-b-full bg-gradient-to-b from-[#e4e2dc] via-[#c7c4bc] to-[#9a978f] shadow-[0_10px_20px_-8px_rgba(17,17,16,0.3)] ${
              isCompact ? 'h-[4px]' : 'h-[7px] md:h-[9px]'
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Floating Full-Bezel iPhone beside Laptop (proportionately shorter!) */}
        <div
          className={`relative aspect-[780/1688] shrink-0 overflow-hidden border-[#171715] bg-white shadow-[0_22px_38px_-14px_rgba(17,17,16,0.38)] ${
            isCompact
              ? 'w-[19%] rounded-[12px] border-[3px]'
              : isEmbedded
                ? 'w-[19%] rounded-[20px] border-[5px]'
                : 'w-[19%] max-w-[185px] rounded-[26px] border-[6px]'
          }`}
        >
          <span
            className={`absolute left-1/2 top-1 z-10 -translate-x-1/2 rounded-full bg-[#171715] ${
              isCompact ? 'h-1 w-5' : 'top-1.5 h-2 w-10 md:h-2.5 md:w-12'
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
      </div>
    </div>
  );
}
