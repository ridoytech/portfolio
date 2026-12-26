import React from 'react';
import {
  Check,
  Database,
  Globe,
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
 * Six distinct, vibrant, eye-catching animated micro-UI scenes for the
 * "Six areas, one product mindset" 1–2–3 bento grid:
 *   - ai         -> Coral Rose (#e11d48) on Deep Slate-Ink (#141518)
 *   - cms        -> Electric Indigo (#4f46e5)
 *   - fullstack  -> Emerald Teal (#059669)
 *   - ux         -> Vivid Violet (#7c3aed)
 *   - security   -> Ocean Sky (#0284c7)
 *   - leadership -> Warm Amber (#d97706)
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
    <div className="grid gap-3 rounded-[22px] border border-white/10 bg-[#0d0e11]/85 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] sm:grid-cols-12 sm:p-5">
      {/* Left: Animated Chat Assistant Window */}
      <div className="flex flex-col justify-between rounded-2xl border border-[#e5e2da] bg-white p-3.5 text-[#111110] shadow-[0_18px_36px_-22px_rgba(0,0,0,0.55)] sm:col-span-8">
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-[#efede7] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#fca5a5]" />
              <span className="h-2 w-2 rounded-full bg-[#fcd34d]" />
              <span className="h-2 w-2 rounded-full bg-[#6ee7b7]" />
            </div>
            <span className="rounded-full bg-[#fff1f2] px-2.5 py-0.5 text-[10px] font-semibold text-[#be123c]">
              Chat assistant
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          <div className="space-y-2.5 text-[11px] leading-snug">
            <div className="svc-chat-1 ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#e11d48] px-3 py-2 font-medium text-white shadow-xs">
              Can I book a consultation this week?
            </div>

            <div className="svc-chat-2 max-w-[88%] rounded-2xl rounded-tl-sm border border-[#f1e9eb] bg-[#fffafb] px-3 py-2 text-[#2c2b28]">
              <div className="mb-1 flex items-center gap-1 text-[9.5px] font-semibold text-[#e11d48]">
                <span className="svc-dot-1 h-1 w-1 rounded-full bg-[#e11d48]" />
                <span className="svc-dot-2 h-1 w-1 rounded-full bg-[#e11d48]" />
                <span className="svc-dot-3 h-1 w-1 rounded-full bg-[#e11d48]" />
                <span className="ml-0.5">Assistant</span>
              </div>
              Thursday at 2pm is open. Shall I reserve it for you?
            </div>

            <div className="svc-chat-3 ml-auto w-fit rounded-2xl rounded-tr-sm bg-[#e11d48] px-3 py-1.5 font-medium text-white">
              Yes, please
            </div>
          </div>
        </div>

        <div className="svc-chat-4 mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-[10.5px] font-semibold text-emerald-700">
          <Check className="h-3.5 w-3.5 text-emerald-600" />
          Booking created · enquiry saved
        </div>
      </div>

      {/* Right: Vibrant Multi-Channel Stack */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-4">
        {[
          { Icon: Globe, label: 'Web chat', iconBg: 'bg-[#e11d48]', delay: '0s' },
          { Icon: Phone, label: 'Phone agent', iconBg: 'bg-[#f97316]', delay: '0.8s' },
          { Icon: MessageCircle, label: 'WhatsApp', iconBg: 'bg-[#10b981]', delay: '1.6s' },
        ].map(({ Icon, label, iconBg, delay }) => (
          <div
            key={label}
            className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-white backdrop-blur-xs"
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white ${iconBg}`}>
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-white">{label}</p>
              <p className="flex items-center gap-1 text-[9.5px] text-emerald-300/95">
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
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#e11d48]" />
          <span>Complex cases route to humans</span>
        </div>
      </div>
    </div>
  );
}

function TerminalAgentVisual() {
  return (
    <div
      className="relative flex h-[228px] items-center justify-center overflow-hidden rounded-[20px] border border-[#dce1fb] p-4 sm:p-5"
      style={{
        backgroundColor: '#f5f7ff',
        backgroundImage:
          'linear-gradient(to right, rgba(79,70,229,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(79,70,229,0.06) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="w-full max-w-[390px] overflow-hidden rounded-xl border border-[#2a2d45] bg-[#141625] text-white shadow-[0_22px_44px_-18px_rgba(49,46,129,0.45)]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#1c1f33] px-3.5 py-2">
          <span className="h-2 w-2 rounded-full bg-[#fb7185]/80" />
          <span className="h-2 w-2 rounded-full bg-[#fbbf24]/80" />
          <span className="h-2 w-2 rounded-full bg-[#34d399]/80" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[10px] text-indigo-200/75">
            <Terminal className="h-3 w-3 text-indigo-400" />
            admin ~/portfolio
          </span>
        </div>

        <div className="space-y-2 p-4 font-mono text-[10.5px] leading-snug">
          <p className="text-white">
            <span className="mr-1.5 text-indigo-400">&gt;</span>
            Add dynamic CMS section &amp; API
          </p>

          <p className="svc-term-1 flex items-center gap-2 text-emerald-400">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-slate-200">Schema &amp; RLS policies synced</span>
          </p>
          <p className="svc-term-2 flex items-center gap-2 text-emerald-400">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-slate-200">Plan: 3 components, 1 migration</span>
          </p>
          <p className="svc-term-3 flex items-center gap-2 text-emerald-400">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-slate-200">Card grid &amp; drawer CRUD built</span>
          </p>
          <p className="svc-term-4 flex items-center gap-2 text-emerald-400">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-slate-200">Build passes with zero errors</span>
          </p>

          <div className="flex items-center justify-between pt-2">
            <span className="svc-term-badge inline-flex items-center gap-1.5 rounded-md bg-[#4f46e5] px-2.5 py-1 text-[10px] font-semibold text-white shadow-[0_6px_14px_-4px_rgba(79,70,229,0.65)]">
              → Ready for review
            </span>
            <span className="svc-cursor h-3.5 w-1.5 bg-indigo-300" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FullStackFlowVisual() {
  return (
    <div
      className="relative flex h-[228px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#d1fae5] p-4 sm:p-5"
      style={{
        backgroundColor: '#f3fbf7',
        backgroundImage:
          'linear-gradient(to right, rgba(5,150,105,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(5,150,105,0.06) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="relative flex w-full max-w-[440px] items-center justify-between gap-2">
        {/* Frontend mini window */}
        <div className="relative z-10 w-[30%] rounded-xl border border-[#ccebd9] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(5,150,105,0.22)]">
          <div className="mb-2 flex items-center gap-1 border-b border-[#edf5f0] pb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#bbf7d0]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#a7f3d0]" />
            <span className="ml-1 text-[8.5px] font-medium text-[#047857]">web app</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-[#d1fae5]" />
            <div className="h-2 w-3/5 rounded-full bg-[#ecfdf5]" />
            <div className="mt-2 h-4 w-1/2 rounded-md bg-[#059669]" />
          </div>
        </div>

        {/* Animated connector 1 */}
        <div className="relative h-px flex-1 border-t border-dashed border-[#6ee7b7]">
          <span className="svc-packet-1 absolute -top-[4px] h-2 w-2 rounded-full bg-[#059669] shadow-[0_0_8px_rgba(5,150,105,0.65)]" />
        </div>

        {/* API Card */}
        <div className="relative z-10 w-[28%] rounded-xl border border-[#ccebd9] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(5,150,105,0.22)]">
          <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#d1fae5] text-[#047857]">
            <Server className="h-3 w-3" />
          </span>
          <p className="text-[11px] font-semibold text-[#111110]">API</p>
          <p className="mt-0.5 text-[9px] leading-tight text-[#526059]">
            Validated, role-checked
          </p>
        </div>

        {/* Animated connector 2 */}
        <div className="relative h-px flex-1 border-t border-dashed border-[#6ee7b7]">
          <span className="svc-packet-2 absolute -top-[4px] h-2 w-2 rounded-full bg-[#0d9488] shadow-[0_0_8px_rgba(13,148,136,0.65)]" />
        </div>

        {/* Database Card */}
        <div className="relative z-10 w-[28%] rounded-xl border border-[#ccebd9] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(5,150,105,0.22)]">
          <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#d1fae5] text-[#047857]">
            <Database className="h-3 w-3" />
          </span>
          <p className="text-[11px] font-semibold text-[#111110]">Postgres</p>
          <p className="mt-0.5 text-[9px] leading-tight text-[#526059]">
            Every row scoped
          </p>
        </div>
      </div>

      {/* Tenant pills */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {['Client A', 'Client B', 'Client C'].map((name, i) => (
          <span
            key={name}
            className="svc-tenant-pulse inline-flex items-center gap-1 rounded-full border border-[#a7f3d0] bg-white px-2.5 py-1 text-[9.5px] font-medium text-[#065f46] shadow-xs"
            style={{ animationDelay: `${i * 0.9}s` }}
          >
            <Lock className="h-2.5 w-2.5 text-[#059669]" />
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}

function UxCanvasVisual() {
  return (
    <div
      className="relative flex h-[178px] items-center justify-center overflow-hidden rounded-[18px] border border-[#e4ddfb] p-3.5"
      style={{
        backgroundColor: '#f8f5ff',
        backgroundImage:
          'linear-gradient(to right, rgba(124,58,237,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(124,58,237,0.06) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="relative flex w-full items-center gap-2.5">
        <div className="relative flex-1 rounded-xl border border-[#ddd6fe] bg-white p-3 shadow-[0_12px_24px_-12px_rgba(124,58,237,0.2)]">
          <span className="absolute -top-2 left-3 rounded bg-[#7c3aed] px-1.5 py-0.5 text-[8px] font-semibold text-white">
            24
          </span>
          <p className="text-[11.5px] font-semibold tracking-tight text-[#111110]">
            Book a session
          </p>
          <div className="mt-2.5 flex items-center gap-2">
            <span className="svc-ux-btn inline-flex rounded-md bg-[#18181b] px-2.5 py-1 text-[9.5px] font-medium text-white">
              Continue
            </span>
            <span className="rounded bg-[#7c3aed] px-1.5 py-0.5 text-[8px] font-semibold text-white">
              16
            </span>
          </div>

          <svg
            viewBox="0 0 24 24"
            className="svc-cursor-glide pointer-events-none absolute h-4 w-4 drop-shadow-sm"
            aria-hidden="true"
          >
            <path
              d="M4 3l16 8.5-7 1.8L9.5 21 4 3z"
              fill="#7c3aed"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
          </svg>

          <div className="svc-saved-pill mt-2.5 inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[8.5px] font-semibold text-emerald-700">
            <Check className="h-2.5 w-2.5" />
            Saved
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2">
          <div className="rounded-xl border border-[#ddd6fe] bg-white px-2.5 py-2 text-center shadow-xs">
            <p className="font-editorial text-[18px] leading-none text-[#5b21b6]">Aa</p>
            <p className="mt-0.5 text-[7.5px] text-[#7c3aed]/75">Serif</p>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#ddd6fe] bg-white p-1.5 shadow-xs">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#7c3aed] text-white">
              <Monitor className="h-3 w-3" />
            </span>
            <span className="flex h-5 w-5 items-center justify-center rounded-md text-[#7c3aed]/70">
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
    <div
      className="relative flex h-[178px] items-center justify-center overflow-hidden rounded-[18px] border border-[#cdeafa] p-3.5"
      style={{
        backgroundColor: '#f2f9fe',
        backgroundImage:
          'linear-gradient(to right, rgba(2,132,199,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(2,132,199,0.06) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="flex w-full items-center gap-2.5">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0284c7] text-white shadow-[0_12px_24px_-10px_rgba(2,132,199,0.55)]">
          <span className="svc-shield-ring absolute inset-0 rounded-2xl border border-[#0284c7]/60" />
          <ShieldCheck className="h-5 w-5 text-white" />
        </div>

        <div className="min-w-0 flex-1 rounded-xl border border-[#bae6fd] bg-white p-2.5 shadow-[0_10px_22px_-12px_rgba(2,132,199,0.18)]">
          <p className="mb-2 flex items-center gap-1.5 border-b border-[#e0f2fe] pb-1.5 text-[9.5px] font-semibold text-[#0c4a6e]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0ea5e9]" />
            All checks passing
          </p>
          <div className="space-y-1.5">
            {checks.map((item, idx) => (
              <div key={item} className="flex items-center justify-between gap-2 text-[9px]">
                <span className="truncate text-[#334155]">{item}</span>
                <Check
                  className="svc-sec-check h-3 w-3 shrink-0 text-[#0284c7]"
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
    <div
      className="relative flex h-[178px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#fde6b8] p-3.5"
      style={{
        backgroundColor: '#fffbf0',
        backgroundImage:
          'linear-gradient(to right, rgba(217,119,6,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(217,119,6,0.06) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="relative grid flex-1 grid-cols-4 gap-1.5">
        {cols.map((col, idx) => (
          <div
            key={col}
            className={`rounded-lg border p-1.5 ${
              idx === 3
                ? 'border-[#fcd34d] bg-[#fef3c7]/70'
                : 'border-[#f3e6c8] bg-white/85'
            }`}
          >
            <p
              className={`text-center text-[7px] font-semibold uppercase tracking-wider ${
                idx === 3 ? 'text-[#b45309]' : 'text-[#92400e]/60'
              }`}
            >
              {col}
            </p>
          </div>
        ))}

        {/* Gliding task card */}
        <div className="svc-kanban-card pointer-events-none absolute top-6 z-10 w-[23%] rounded-lg border border-[#f59e0b]/60 bg-white px-1.5 py-2 shadow-[0_8px_18px_-8px_rgba(217,119,6,0.35)]">
          <div className="h-1 w-3/4 rounded-full bg-[#f59e0b]" />
          <p className="mt-1 text-[8px] font-semibold leading-tight text-[#111110]">
            Booking flow
          </p>
        </div>
      </div>

      {/* Vibrant multi-color team dots + release pill */}
      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center -space-x-1.5">
          {['#e11d48', '#4f46e5', '#059669', '#7c3aed', '#d97706'].map((bg, i) => (
            <span
              key={i}
              className="h-4 w-4 rounded-full border-2 border-white shadow-xs"
              style={{ backgroundColor: bg }}
            />
          ))}
        </div>
        <span className="svc-release-badge inline-flex items-center gap-1 rounded-full bg-[#d97706] px-2 py-0.5 text-[8.5px] font-semibold text-white shadow-xs">
          <Check className="h-2.5 w-2.5" />
          Release shipped
        </span>
      </div>
    </div>
  );
}
