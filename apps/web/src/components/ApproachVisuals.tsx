import React from 'react';
import { Check, Monitor, Smartphone, Tablet, User } from 'lucide-react';

/**
 * Four original-palette, silky GPU-animated micro-UI scenes for
 * "Great software is more than working code." (#approach):
 *   - 0 (People)    -> Bright Aqua-Teal (#0d9488)
 *   - 1 (Trust)     -> Berry Magenta (#db2777)
 *   - 2 (Substance) -> Golden Amber (#d97706)
 *   - 3 (Details)   -> Electric Cobalt (#2563eb)
 */
export default function ApproachVisual({ index }: { index: number }) {
  switch (index) {
    case 0:
      return <PeopleJourneyVisual />;
    case 1:
      return <TrustEnquiryVisual />;
    case 2:
      return <SubstanceChecklistVisual />;
    default:
      return <DetailsCraftVisual />;
  }
}

function PeopleJourneyVisual() {
  return (
    <div
      className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-[20px] border border-[#99f6e4] p-4 sm:p-6"
      style={{
        backgroundColor: '#f0fdfa',
        backgroundImage: 'radial-gradient(rgba(13,148,136,0.14) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="flex w-full max-w-[490px] items-center justify-between gap-4 sm:gap-7">
        {/* Left: User persona + 3-step animated journey */}
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="flex items-center gap-2.5 rounded-xl border border-[#99f6e4] bg-white px-3.5 py-2.5 shadow-[0_12px_26px_-16px_rgba(13,148,136,0.3)]">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#ccfbf1] text-[#0f766e]">
              <User className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] text-[#0f766e]/75">Who is it for?</p>
              <p className="truncate text-[11.5px] font-semibold text-[#111110]">
                A client booking advice
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-[#ccfbf1] bg-white p-3 shadow-[0_14px_28px_-16px_rgba(13,148,136,0.24)]">
            <div className="space-y-2 text-[11px]">
              <p className="app-step-1 flex items-center gap-2 text-[#475569]">
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#f0fdfa] text-[9.5px] font-semibold text-[#0f766e]">
                  1
                </span>
                Find the service
              </p>
              <p className="app-step-2 flex items-center gap-2 text-[#475569]">
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#f0fdfa] text-[9.5px] font-semibold text-[#0f766e]">
                  2
                </span>
                Choose a time
              </p>
              <p className="app-step-3 flex items-center gap-2 font-semibold text-[#0f766e]">
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#0d9488] text-white shadow-[0_4px_10px_-2px_rgba(13,148,136,0.55)]">
                  <Check className="h-2.5 w-2.5" />
                </span>
                Booked
              </p>
            </div>
          </div>
        </div>

        {/* Right: Device cards with cascading Aqua checks */}
        <div className="flex shrink-0 flex-col gap-2.5">
          {[
            { Icon: Monitor, delay: '0s' },
            { Icon: Tablet, delay: '0.55s' },
            { Icon: Smartphone, delay: '1.1s' },
          ].map(({ Icon, delay }, i) => (
            <div
              key={i}
              className="relative flex h-11 w-14 items-center justify-center rounded-xl border border-[#99f6e4] bg-white text-[#1e293b] shadow-[0_10px_20px_-14px_rgba(13,148,136,0.3)]"
            >
              <Icon className="h-4 w-4 text-[#0f766e]" />
              <span
                className="app-dev-check absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#0d9488] text-white shadow-xs"
                style={{ animationDelay: delay }}
              >
                <Check className="h-2.5 w-2.5" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function TrustEnquiryVisual() {
  return (
    <div
      className="relative flex h-[220px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#fbcfe8] p-5"
      style={{
        backgroundColor: '#fff5f9',
        backgroundImage: 'radial-gradient(rgba(219,39,119,0.14) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="relative w-full max-w-[270px] rounded-2xl border border-[#fbcfe8] bg-white p-4 shadow-[0_18px_36px_-18px_rgba(219,39,119,0.28)]">
        <p className="text-[10px] font-medium text-[#64748b]">Your email</p>
        <div className="app-email-input mt-1.5 flex items-center rounded-lg border border-[#f472b6] bg-[#fffafb] px-3 py-2 text-[11px] font-medium text-[#1e293b]">
          <span>hello@company.com</span>
          <span className="svc-cursor ml-0.5 h-3.5 w-[1.5px] bg-[#db2777]" aria-hidden="true" />
        </div>

        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          className="app-trust-btn relative mt-3 flex w-full items-center justify-center rounded-lg bg-[#db2777] py-2 text-[11.5px] font-semibold text-white shadow-[0_8px_18px_-6px_rgba(219,39,119,0.6)]"
        >
          Send enquiry
          <span className="app-trust-ring pointer-events-none absolute inset-0 rounded-lg border-2 border-[#db2777]" />
        </button>

        {/* Gliding pointer cursor */}
        <svg
          viewBox="0 0 24 24"
          className="app-trust-cursor pointer-events-none absolute h-4 w-4 drop-shadow-sm"
          aria-hidden="true"
        >
          <path
            d="M4 3l16 8.5-7 1.8L9.5 21 4 3z"
            fill="#18181b"
            stroke="#ffffff"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      <div className="app-trust-toast mt-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1a1318] px-3.5 py-1.5 text-[10px] font-medium text-white shadow-sm">
        <Check className="h-3 w-3 text-[#f472b6]" />
        Sent. We reply within a day.
      </div>
    </div>
  );
}

function SubstanceChecklistVisual() {
  const rows = [
    'AI genuinely improves it',
    'Secure and reliable',
    'Easy to maintain',
    'Real business value',
  ];

  return (
    <div
      className="relative flex h-[220px] items-end justify-center overflow-hidden rounded-[20px] border border-[#fde68a] px-5 pt-6"
      style={{
        backgroundColor: '#fffbeb',
        backgroundImage: 'radial-gradient(rgba(217,119,6,0.14) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="relative h-full w-full max-w-[300px] overflow-hidden rounded-t-2xl border border-b-0 border-[#fcd34d] bg-white p-4 shadow-[0_18px_36px_-18px_rgba(217,119,6,0.28)]">
        <div className="svc-shimmer pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[#fef3c7]/80 to-transparent" />

        <div className="relative mb-3.5 flex items-center justify-between border-b border-[#fef3c7] pb-2.5">
          <p className="text-[11.5px] font-semibold text-[#111110]">Before it ships</p>
          <span className="rounded-full bg-[#fef3c7] px-2 py-0.5 text-[9px] font-semibold text-[#b45309]">
            Every time
          </span>
        </div>

        <div className="relative space-y-3">
          {rows.map((label, idx) => (
            <div
              key={label}
              className="app-sub-row flex items-center gap-2.5 text-[11px] font-medium text-[#3b3a36]"
              style={{ animationDelay: `${idx * 0.48}s` }}
            >
              <span
                className="app-sub-dot flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#d97706] text-white"
                style={{ animationDelay: `${idx * 0.48}s` }}
              >
                <Check className="h-2.5 w-2.5" />
              </span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DetailsCraftVisual() {
  return (
    <div
      className="relative flex h-[220px] items-center justify-center overflow-hidden rounded-[20px] border border-[#bfdbfe] p-4 sm:p-6"
      style={{
        backgroundColor: '#f4f8ff',
        backgroundImage: 'radial-gradient(rgba(37,99,235,0.14) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      <div className="flex w-full max-w-[500px] flex-col gap-3">
        <div className="grid grid-cols-12 gap-3">
          {/* Typography Tile */}
          <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-[#bfdbfe] bg-white p-3.5 shadow-[0_12px_26px_-16px_rgba(37,99,235,0.28)]">
            <p className="font-editorial text-[30px] leading-none text-[#1e3a8a]">Aa</p>
            <p className="mt-2 truncate text-[9px] font-medium text-[#64748b]">
              Instrument Serif
            </p>
          </div>

          {/* Animated Spacing / Hierarchy Bars */}
          <div className="col-span-4 flex items-end justify-between gap-1.5 rounded-2xl border border-[#bfdbfe] bg-white p-3.5 shadow-[0_12px_26px_-16px_rgba(37,99,235,0.28)]">
            {[
              { h: 'h-4', delay: '0s', bg: 'bg-[#dbeafe]' },
              { h: 'h-6', delay: '0.2s', bg: 'bg-[#bfdbfe]' },
              { h: 'h-9', delay: '0.4s', bg: 'bg-[#93c5fd]' },
              { h: 'h-12', delay: '0.6s', bg: 'bg-[#2563eb]' },
            ].map((bar, i) => (
              <span
                key={i}
                className={`app-eq-bar w-full rounded-t-md ${bar.h} ${bar.bg}`}
                style={{ animationDelay: bar.delay }}
              />
            ))}
          </div>

          {/* Motion Curve Tile */}
          <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-[#bfdbfe] bg-white p-3 shadow-[0_12px_26px_-16px_rgba(37,99,235,0.28)]">
            <div className="relative h-12 w-full">
              <svg viewBox="0 0 100 50" className="h-full w-full overflow-visible">
                <path
                  d="M 6 42 C 30 42, 42 10, 94 10"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle r="4.5" fill="#2563eb" stroke="#ffffff" strokeWidth="1.5">
                  <animateMotion
                    dur="2.8s"
                    repeatCount="indefinite"
                    keyPoints="0;1;0"
                    keyTimes="0;0.5;1"
                    calcMode="spline"
                    keySplines="0.16 1 0.3 1; 0.16 1 0.3 1"
                    path="M 6 42 C 30 42, 42 10, 94 10"
                  />
                </circle>
              </svg>
            </div>
            <p className="text-[9px] font-medium text-[#64748b]">ease-out</p>
          </div>
        </div>

        {/* Bottom Color Swatch + AA Contrast Bar */}
        <div className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-[#bfdbfe] bg-white px-3.5 py-2 shadow-[0_10px_22px_-16px_rgba(37,99,235,0.25)]">
          <div className="flex items-center gap-1.5">
            {['#111110', '#2563eb', '#db2777', '#0d9488', '#e5e7eb'].map((hex, i) => (
              <span
                key={hex}
                className="app-swatch h-4 w-4 rounded-sm border border-black/10"
                style={{ backgroundColor: hex, animationDelay: `${i * 0.25}s` }}
              />
            ))}
          </div>
          <span className="h-3.5 w-px bg-[#dbeafe]" aria-hidden="true" />
          <span className="inline-flex items-center gap-1 rounded-full bg-[#eff6ff] px-2 py-0.5 text-[9.5px] font-semibold text-[#1d4ed8]">
            <Check className="h-2.5 w-2.5" />
            AA contrast
          </span>
        </div>
      </div>
    </div>
  );
}
