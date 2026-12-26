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
 * Unified studio showcase matching our pre-rendered mockup artwork:
 * - mockupMode === 'full': renders pre-built Laptop + Phone mockup cleanly at 16:10.
 * - device mode: renders real 16:10 desktop + real mobile screenshots as floating,
 *   full-bezel devices over the exact matching studio graph grid with Bebas Neue
 *   wordmark + signature orange accent square.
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
    ? 'rounded-[24px] border border-[#111110]/[0.07]'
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
          ? 'flex aspect-[16/10] flex-col justify-between px-5 pb-4 pt-4 sm:px-7 sm:pb-5 sm:pt-5'
          : isEmbedded
            ? 'flex flex-col justify-between px-6 pb-6 pt-5 sm:px-8 sm:pb-7 sm:pt-6'
            : 'flex flex-col justify-between px-6 pb-8 pt-7 md:px-12 md:pb-10 md:pt-10'
      }`}
    >
      {/* Matching studio condensed wordmark + orange square dot */}
      <div className={isCompact ? 'mb-3 sm:mb-4' : isEmbedded ? 'mb-5' : 'mb-7 md:mb-8'}>
        <p
          className={`font-mockup truncate leading-none tracking-[0.015em] text-[#0f0f0e] ${
            isCompact
              ? 'text-[30px] sm:text-[38px] lg:text-[42px]'
              : isEmbedded
                ? 'text-[36px] sm:text-[44px]'
                : 'text-[42px] sm:text-[56px] md:text-[64px]'
          }`}
        >
          {upperTitle}
          <span
            className={`ml-1 inline-block bg-[#f24c1a] align-baseline ${
              isCompact
                ? 'h-[7px] w-[7px] sm:h-[8px] sm:w-[8px]'
                : isEmbedded
                  ? 'h-[8px] w-[8px]'
                  : 'h-[10px] w-[10px] md:h-[12px] md:w-[12px]'
            }`}
          />
        </p>
      </div>

      {/* Floating full-bezel 16:10 Laptop + Phone pair matching static mockups */}
      <div
        className={`relative mx-auto flex w-full flex-1 items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isCompact ? 'max-w-[92%] group-hover:scale-[1.02]' : 'max-w-[90%]'
        }`}
      >
        {/* Floating Laptop Group */}
        <div
          className={`relative flex flex-col items-center ${
            isCompact ? 'mr-10 w-[78%] sm:mr-14' : isEmbedded ? 'mr-14 w-[76%]' : 'mr-16 w-[76%] max-w-[720px] md:mr-24'
          }`}
        >
          <div
            className={`relative w-full overflow-hidden border-[#171715] bg-white shadow-[0_24px_48px_-18px_rgba(17,17,16,0.32)] aspect-[16/10] ${
              isCompact
                ? 'rounded-t-[10px] border-[5px] border-b-[3px] sm:rounded-t-[12px] sm:border-[6px] sm:border-b-[4px]'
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
            className={`w-[108%] rounded-b-full bg-gradient-to-b from-[#e4e2dc] via-[#c7c4bc] to-[#9a978f] shadow-[0_12px_22px_-8px_rgba(17,17,16,0.32)] ${
              isCompact ? 'h-[5px] sm:h-[6px]' : 'h-[7px] md:h-[9px]'
            }`}
            aria-hidden="true"
          />
        </div>

        {/* Floating Full-Bezel iPhone overlapping bottom-right */}
        <div
          className={`absolute z-20 overflow-hidden border-[#171715] bg-white shadow-[0_26px_44px_-14px_rgba(17,17,16,0.42)] aspect-[780/1688] ${
            isCompact
              ? 'bottom-0 right-1 h-[94%] rounded-[18px] border-[4px] sm:right-2 sm:rounded-[22px] sm:border-[5px]'
              : isEmbedded
                ? 'bottom-0 right-1 h-[92%] rounded-[22px] border-[5px] sm:right-3'
                : 'bottom-0 right-1 h-[92%] rounded-[26px] border-[6px] sm:right-4 md:right-8'
          }`}
        >
          <span
            className={`absolute left-1/2 top-1.5 z-10 -translate-x-1/2 rounded-full bg-[#171715] ${
              isCompact ? 'h-1.5 w-7 sm:h-2 sm:w-9' : 'h-2 w-10 md:h-2.5 md:w-12'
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
