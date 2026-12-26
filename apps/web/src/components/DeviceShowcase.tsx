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
}

/**
 * Supports TWO clean visual modes matched exactly to 16:10 (1.60) assets:
 * 1) mockupMode === 'full': displays a pre-rendered Laptop + Phone mockup image edge-to-edge
 *    with zero double bezels and zero badge overlap on artwork titles.
 * 2) device mode: renders real 16:10 desktop screenshot inside a matching 16:10 laptop frame
 *    (zero horizontal edge cropping!) + real mobile screenshot inside the phone frame.
 */
export default function DeviceShowcase({
  title,
  coverImage,
  desktopImage,
  mobileImage,
  mockupMode,
  compact = true,
  size,
}: DeviceShowcaseProps) {
  const variant: 'compact' | 'embedded' | 'hero' = size || (compact ? 'compact' : 'hero');
  const isCompact = variant === 'compact';
  const isEmbedded = variant === 'embedded';
  const isFullMockup = mockupMode === 'full';
  const laptopSrc = desktopImage || coverImage;
  const phoneSrc = mobileImage || desktopImage || coverImage;
  const upperTitle = title.toUpperCase();

  if (isFullMockup && coverImage) {
    return (
      <div
        className={`relative overflow-hidden border-b border-[#eceae3] bg-[#f7f6f2] ${
          isCompact ? '' : 'rounded-[28px] border'
        }`}
      >
        <img
          src={coverImage}
          alt={`${title} mockup`}
          className={`aspect-[16/10] w-full object-cover object-center transition-transform duration-500 ${
            isCompact ? 'group-hover:scale-[1.02]' : ''
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden border-b border-[#eceae3] bg-[#f5f4f0] ${
        isCompact
          ? 'flex aspect-[16/10] flex-col justify-between px-4 pb-0 pt-3.5'
          : isEmbedded
            ? 'rounded-[24px] border px-5 pb-0 pt-5 sm:px-7 sm:pt-6'
            : 'rounded-[28px] border px-6 pb-0 pt-7 md:px-12 md:pt-10'
      }`}
    >
      {/* Top wordmark — sized per variant so long names never clip */}
      <div className={isCompact ? 'mb-2' : isEmbedded ? 'mb-4' : 'mb-5 md:mb-7'}>
        <p
          className={`truncate font-black tracking-[-0.04em] text-[#111110] ${
            isCompact
              ? 'text-[15px]'
              : isEmbedded
                ? 'text-[18px] sm:text-[23px]'
                : 'text-[22px] sm:text-[32px] md:text-[38px]'
          }`}
        >
          {upperTitle}
          <span className="ml-0.5 inline-block h-[0.22em] w-[0.22em] bg-[#111110] align-baseline" />
        </p>
      </div>

      {/* Exact 16:10 Laptop + Real Mobile Screenshot Frame */}
      <div
        className={`relative mx-auto flex w-full items-end ${
          isCompact ? 'justify-start' : 'justify-start md:px-4'
        }`}
      >
        {/* Laptop Frame (true 16:10 viewport prevents side cropping!) */}
        <div
          className={`relative overflow-hidden rounded-t-xl border-[4px] border-b-0 border-[#171715] bg-white shadow-[0_24px_48px_-20px_rgba(17,17,16,0.32)] ${
            isCompact
              ? 'aspect-[16/10] w-[82%]'
              : isEmbedded
                ? 'aspect-[16/10] w-[82%] rounded-t-2xl border-[6px] border-b-0'
                : 'aspect-[16/10] w-[80%] max-w-[780px] rounded-t-2xl border-[7px] border-b-0 md:border-[8px]'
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
          className={`absolute bottom-0 z-20 overflow-hidden rounded-t-[16px] border-[4px] border-b-0 border-[#171715] bg-white shadow-[0_24px_44px_-16px_rgba(17,17,16,0.38)] ${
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

        {/* Subtle laptop base lip */}
        <div
          className={`pointer-events-none absolute bottom-0 left-0 right-14 h-[4px] rounded-t-sm bg-gradient-to-b from-[#d8d6cf] to-[#9b9991] ${
            isCompact ? '' : 'left-2 right-24 h-[7px] md:left-4 md:h-[9px]'
          }`}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
