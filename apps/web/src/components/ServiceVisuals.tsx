import React from 'react';
import {
  Check,
  Database,
  Globe,
  Layers,
  Lock,
  MessageCircle,
  Monitor,
  Phone,
  Server,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';

/**
 * Six bespoke, GPU-animated micro-UI scenes for the "Six areas, one product mindset"
 * 1–2–3 tiered bento grid. Styled in Irfan Hasan's calm Matte Obsidian (#191917),
 * Warm Stone-Bronze (#6e5a3e), and crisp gallery white palette.
 * Respects `prefers-reduced-motion: reduce` via globals.css.
 */
export default function ServiceVisual({ type }: { type: string }) {
  switch (type) {
    case 'ai':
      return <AiChatVisual />;
    case 'cms':
      return <TerminalAgentVisual />;
    case 'fullstack':
      return <FullStackFlowVisual />;
    case 'ux':
      return <UxCanvasVisual />;
    case 'security':
      return <SecurityAuditVisual />;
    case 'leadership':
      return <KanbanDeliveryVisual />;
    default:
      return <FullStackFlowVisual />;
  }
}

function AiChatVisual() {
  return (
    <div className="grid gap-3 rounded-[22px] border border-white/10 bg-[#121210]/90 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:grid-cols-12 sm:p-5">
      {/* Left: Animated Chat Assistant Window */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#e5e2da] bg-white p-3.5 text-[#111110] shadow-[0_18px_36px_-22px_rgba(0,0,0,0.55)] sm:col-span-8">
        <div>
          {/* Window chrome */}
          <div className="mb-3 flex items-center justify-between border-b border-[#efede7] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#e5e2da]" />
              <span className="h-2 w-2 rounded-full bg-[#e5e2da]" />
              <span className="h-2 w-2 rounded-full bg-[#e5e2da]" />
            </div>
            <span className="rounded-full bg-[#f5f4f0] px-2.5 py-0.5 text-[10px] font-medium text-[#5f5e59]">
              Chat assistant
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          {/* Animated conversation loop */}
          <div className="space-y-2.5 text-[11px] leading-snug">
            <div className="svc-chat-1 ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#6e5a3e] px-3 py-2 font-medium text-white shadow-xs">
              Can I book a consultation this week?
            </div>

            <div className="svc-chat-2 max-w-[88%] rounded-2xl rounded-tl-sm border border-[#eceae3] bg-[#fafaf8] px-3 py-2 text-[#2c2b28]">
              <div className="mb-1 flex items-center gap-1 text-[9.5px] font-semibold text-[#6e5a3e]">
                <span className="svc-dot-1 h-1 w-1 rounded-full bg-[#6e5a3e]" />
                <span className="svc-dot-2 h-1 w-1 rounded-full bg-[#6e5a3e]" />
                <span className="svc-dot-3 h-1 w-1 rounded-full bg-[#6e5a3e]" />
                <span className="ml-0.5">Assistant</span>
              </div>
              Thursday at 2pm is open. Shall I reserve it for you?
            </div>

            <div className="svc-chat-3 ml-auto w-fit rounded-2xl rounded-tr-sm bg-[#191917] px-3 py-1.5 font-medium text-white">
              Yes, please
            </div>
          </div>
        </div>

        {/* Confirmed state pill */}
        <div className="svc-chat-4 mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10.5px] font-semibold text-emerald-800">
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          Booking created · enquiry saved
        </div>
      </div>

      {/* Right: Live Channel Stack */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-4">
        {[
          { Icon: Globe, label: 'Web chat', delay: '0s' },
          { Icon: Phone, label: 'Phone agent', delay: '0.8s' },
          { Icon: MessageCircle, label: 'WhatsApp', delay: '1.6s' },
        ].map(({ Icon, label, delay }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-white backdrop-blur-xs"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#6e5a3e]/90 text-white">
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-white">{label}</p>
              <p className="flex items-center gap-1 text-[9.5px] text-emerald-300/90">
                <span
                  className="svc-live-pulse h-1.5 w-1.5 rounded-full bg-emerald-400"
                  style={{ animationDelay: delay }}
                />
                Live
              </p>
            </div>
          </div>
        ))}

        <div className="flex items-center gap-2 rounded-xl border border-[#e5e2da] bg-white px-3 py-2.5 text-[10px] font-medium leading-tight text-[#2c2b28]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#6e5a3e]" />
          <span>Complex cases route to humans</span>
        </div>
      </div>
    </div>
  );
}

function TerminalAgentVisual() {
  return (
    <div className="mockup-grid-bg relative flex h-[228px] items-center justify-center overflow-hidden rounded-[20px] border border-[#e7e5df] p-4 sm:p-5">
      <div className="w-full max-w-[390px] overflow-hidden rounded-xl border border-[#2d2c28] bg-[#161614] text-white shadow-[0_20px_42px_-20px_rgba(17,17,16,0.48)]">
        {/* Terminal chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#1f1f1c] px-3.5 py-2">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[10px] text-white/60">
            <Terminal className="h-3 w-3" />
            admin ~/portfolio
          </span>
        </div>

        {/* Animated terminal sequence */}
        <div className="space-y-2 p-4 font-mono text-[10.5px] leading-snug">
          <p className="text-[#e7e4dc]">
            <span className="mr-1.5 text-[#a99272]">&gt;</span>
            Add dynamic CMS section &amp; API
          </p>

          <p className="svc-term-1 flex items-center gap-2 text-emerald-300/90">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-white/75">Schema &amp; RLS policies synced</span>
          </p>
          <p className="svc-term-2 flex items-center gap-2 text-emerald-300/90">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-white/75">Plan: 3 components, 1 migration</span>
          </p>
          <p className="svc-term-3 flex items-center gap-2 text-emerald-300/90">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-white/75">Card grid &amp; drawer CRUD built</span>
          </p>
          <p className="svc-term-4 flex items-center gap-2 text-emerald-300/90">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-white/75">Build passes with zero errors</span>
          </p>

          <div className="flex items-center justify-between pt-2">
            <span className="svc-term-badge inline-flex items-center gap-1.5 rounded-md bg-[#6e5a3e] px-2.5 py-1 text-[10px] font-semibold text-white">
              → Ready for review
            </span>
            <span className="svc-cursor h-3.5 w-1.5 bg-white/80" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FullStackFlowVisual() {
  return (
    <div className="mockup-grid-bg relative flex h-[228px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#e7e5df] p-4 sm:p-5">
      <div className="relative flex w-full max-w-[440px] items-center justify-between gap-2">
        {/* Frontend mini window */}
        <div className="relative z-10 w-[30%] rounded-xl border border-[#e3e0d8] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(17,17,16,0.18)]">
          <div className="mb-2 flex items-center gap-1 border-b border-[#f0eee8] pb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#dedbd2]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#dedbd2]" />
            <span className="ml-1 text-[8.5px] font-medium text-[#8e8c84]">web app</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-[#e7e5df]" />
            <div className="h-2 w-3/5 rounded-full bg-[#f0eee8]" />
            <div className="mt-2 h-4 w-1/2 rounded-md bg-[#191917]" />
          </div>
        </div>

        {/* Animated connector 1 */}
        <div className="relative h-px flex-1 border-t border-dashed border-[#bbb6aa]">
          <span className="svc-packet-1 absolute -top-[4px] h-2 w-2 rounded-full bg-[#6e5a3e] shadow-[0_0_8px_rgba(110,90,62,0.5)]" />
        </div>

        {/* API Card */}
        <div className="relative z-10 w-[28%] rounded-xl border border-[#e3e0d8] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(17,17,16,0.18)]">
          <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#f3efe8] text-[#5e4c33]">
            <Server className="h-3 w-3" />
          </span>
          <p className="text-[11px] font-semibold text-[#111110]">API</p>
          <p className="mt-0.5 text-[9px] leading-tight text-[#6c6a63]">
            Validated, role-checked
          </p>
        </div>

        {/* Animated connector 2 */}
        <div className="relative h-px flex-1 border-t border-dashed border-[#bbb6aa]">
          <span className="svc-packet-2 absolute -top-[4px] h-2 w-2 rounded-full bg-[#191917] shadow-[0_0_8px_rgba(25,25,23,0.35)]" />
        </div>

        {/* Database Card */}
        <div className="relative z-10 w-[28%] rounded-xl border border-[#e3e0d8] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(17,17,16,0.18)]">
          <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#f3efe8] text-[#5e4c33]">
            <Database className="h-3 w-3" />
          </span>
          <p className="text-[11px] font-semibold text-[#111110]">Postgres</p>
          <p className="mt-0.5 text-[9px] leading-tight text-[#6c6a63]">
            Every row scoped
          </p>
        </div>
      </div>

      {/* Tenant pills */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {['Client A', 'Client B', 'Client C'].map((name, i) => (
          <span
            key={name}
            className="svc-tenant-pulse inline-flex items-center gap-1 rounded-full border border-[#e3e0d8] bg-white px-2.5 py-1 text-[9.5px] font-medium text-[#4c4b46] shadow-xs"
            style={{ animationDelay: `${i * 0.9}s` }}
          >
            <Lock className="h-2.5 w-2.5 text-[#6e5a3e]" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

function UxCanvasVisual() {
  return (
    <div className="mockup-grid-bg relative flex h-[178px] items-center justify-center overflow-hidden rounded-[18px] border border-[#e7e5df] p-3.5">
      <div className="relative flex w-full items-center gap-2.5">
        {/* Mini UI Card */}
        <div className="relative flex-1 rounded-xl border border-[#e3e0d8] bg-white p-3 shadow-[0_10px_22px_-12px_rgba(17,17,16,0.18)]">
          <span className="absolute -top-2 left-3 rounded bg-[#6e5a3e] px-1.5 py-0.5 text-[8px] font-semibold text-white">
            24
          </span>
          <p className="text-[11.5px] font-semibold tracking-tight text-[#111110]">
            Book a session
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="svc-ux-btn inline-flex rounded-md bg-[#191917] px-2.5 py-1 text-[9.5px] font-medium text-white">
              Continue
            </span>
            <span className="rounded bg-[#f3efe8] px-1.5 py-0.5 text-[8px] font-semibold text-[#5e4c33]">
              16
            </span>
          </div>

          {/* Gliding cursor */}
          <svg
            viewBox="0 0 24 24"
            className="svc-cursor-glide pointer-events-none absolute h-4 w-4 drop-shadow-sm"
            aria-hidden="true"
          >
            <path
              d="M4 3l16 8.5-7 1.8L9.5 21 4 3z"
              fill="#191917"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
          </svg>

          <div className="svc-saved-pill mt-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[8.5px] font-semibold text-emerald-700">
            <Check className="h-2.5 w-2.5" />
            Saved
          </div>
        </div>

        {/* Side Type + Breakpoint Palette */}
        <div className="flex shrink-0 flex-col gap-2">
          <div className="rounded-xl border border-[#e3e0d8] bg-white px-2.5 py-2 text-center shadow-xs">
            <p className="font-editorial text-[18px] leading-none text-[#111110]">Aa</p>
            <p className="mt-0.5 text-[7.5px] text-[#8e8c84]">Serif</p>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#e3e0d8] bg-white p-1.5 shadow-xs">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#191917] text-white">
              <Monitor className="h-3 w-3" />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md text-[#8e8c84]">
              <Smartphone className="h-3 w-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SecurityAuditVisual() {
  const checks = [
    'Row-level access control',
    'Encrypted at rest',
    'Rate-limit & input guards',
    'CI build checks passing',
  ];

  return (
    <div className="mockup-grid-bg relative flex h-[178px] items-center justify-center overflow-hidden rounded-[18px] border border-[#e7e5df] p-3.5">
      <div className="flex w-full items-center gap-2.5">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#191917] text-white shadow-[0_10px_22px_-10px_rgba(17,17,16,0.45)]">
          <span className="svc-shield-ring absolute inset-0 rounded-2xl border border-[#6e5a3e]/50" />
          <ShieldCheck className="h-5 w-5 text-[#e6dfd2]" />
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-[#e3e0d8] bg-white p-2.5 shadow-[0_10px_22px_-12px_rgba(17,17,16,0.16)]">
          <p className="mb-2 flex items-center gap-1.5 border-b border-[#f0eee8] pb-1.5 text-[9.5px] font-semibold text-[#111110]">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            All checks passing
          </p>
          <div className="space-y-1.5">
            {checks.map((item, idx) => (
              <div key={item} className="flex items-center justify-between gap-2 text-[9px]">
                <span className="truncate text-[#4c4b46]">{item}</span>
                <Check
                  className="svc-sec-check h-3 w-3 shrink-0 text-emerald-600"
                  style={{ animationDelay: `${idx * 0.55}s` }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function KanbanDeliveryVisual() {
  const cols = ['Scoping', 'Build', 'Review', 'Live'];

  return (
    <div className="mockup-grid-bg relative flex h-[178px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#e7e5df] p-3.5">
      {/* Mini 4-column board */}
      <div className="relative grid flex-1 grid-cols-4 gap-1.5">
        {cols.map((col, idx) => (
          <div
            key={col}
            className={`rounded-lg border p-1.5 ${
              idx === 3
                ? 'border-[#d6cebf] bg-[#f8f5ef]'
                : 'border-[#e7e5df] bg-white/80'
            }`}
          >
            <p className="text-center text-[7px] font-semibold uppercase tracking-wider text-[#8e8c84]">
              {col}
            </p>
          </div>
        ))}

        {/* Moving task card gliding across columns */}
        <div className="svc-kanban-card pointer-events-none absolute top-6 z-10 w-[23%] rounded-lg border border-[#6e5a3e]/40 bg-white px-1.5 py-2 shadow-[0_8px_18px_-8px_rgba(17,17,16,0.28)]">
          <div className="h-1 w-3/4 rounded-full bg-[#6e5a3e]" />
          <p className="mt-1 text-[8px] font-semibold leading-tight text-[#111110]">
            Booking flow
          </p>
        </div>
      </div>

      {/* Bottom team dots + signed-off badge */}
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center -space-x-1.5">
          {['#191917', '#6e5a3e', '#8e8c84', '#b4afa4'].map((bg, i) => (
            <span
              key={i}
              className="h-4 w-4 rounded-full border-2 border-white"
              style={{ backgroundColor: bg }}
            />
          ))}
        </div>
        <span className="svc-release-badge inline-flex items-center gap-1 rounded-full bg-[#191917] px-2 py-0.5 text-[8.5px] font-medium text-white">
          <Check className="h-2.5 w-2.5 text-emerald-400" />
          Release shipped
        </span>
      </div>
    </div>
  );
}
