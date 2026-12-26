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
 * Six completely original, vibrant animated micro-UI scenes for
 * "Six areas, one product mindset" on a pure #FFFFFF canvas:
 *   - ai         -> Electric Cyan (#06b6d4) on Deep Plum-Charcoal (#16131c)
 *   - cms        -> Berry Magenta (#db2777)
 *   - fullstack  -> Electric Cobalt (#2563eb)
 *   - ux         -> Sunset Coral (#ea580c)
 *   - security   -> Fresh Lime (#65a30d)
 *   - leadership -> Bright Aqua (#0d9488)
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
    <div className="grid gap-3 rounded-[22px] border border-white/10 bg-[#0e0c13]/90 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:grid-cols-12 sm:p-5">
      {/* Left: Animated Chat Assistant Window */}
      <div className="flex flex-col justify-between rounded-2xl border border-white/80 bg-white p-3.5 text-[#111110] shadow-[0_22px_44px_-22px_rgba(6,182,212,0.45)] sm:col-span-8">
        <div>
          <div className="mb-3 flex items-center justify-between border-b border-[#edf1f3] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#67e8f9]" />
              <span className="h-2 w-2 rounded-full bg-[#f0abfc]" />
              <span className="h-2 w-2 rounded-full bg-[#bef264]" />
            </div>
            <span className="rounded-full bg-[#ecfeff] px-2.5 py-0.5 text-[10px] font-semibold text-[#0e7490]">
              Chat assistant
            </span>
            <span className="w-8" aria-hidden="true" />
          </div>

          <div className="space-y-2.5 text-[11px] leading-snug">
            <div className="svc-chat-1 ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#0891b2] px-3 py-2 font-medium text-white shadow-[0_6px_16px_-6px_rgba(8,145,178,0.55)]">
              Can I book a consultation this week?
            </div>

            <div className="svc-chat-2 max-w-[88%] rounded-2xl rounded-tl-sm border border-[#cffafe] bg-[#f4fdff] px-3 py-2 text-[#1e293b]">
              <div className="mb-1 flex items-center gap-1 text-[9.5px] font-semibold text-[#0891b2]">
                <span className="svc-dot-1 h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
                <span className="svc-dot-2 h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
                <span className="svc-dot-3 h-1.5 w-1.5 rounded-full bg-[#06b6d4]" />
                <span className="ml-0.5">Assistant</span>
              </div>
              Thursday at 2pm is open. Shall I reserve it for you?
            </div>

            <div className="svc-chat-3 ml-auto w-fit rounded-2xl rounded-tr-sm bg-[#0891b2] px-3 py-1.5 font-medium text-white shadow-[0_6px_14px_-6px_rgba(8,145,178,0.5)]">
              Yes, please
            </div>
          </div>
        </div>

        <div className="svc-chat-4 mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-[#a5f3fc] bg-[#ecfeff] px-3 py-2 text-[10.5px] font-semibold text-[#0e7490]">
          <Check className="h-3.5 w-3.5 text-[#0891b2]" />
          Booking created · enquiry saved
        </div>
      </div>

      {/* Right: Multi-Channel Stack */}
      <div className="flex flex-col justify-between gap-2.5 sm:col-span-4">
        {[
          { Icon: Globe, label: 'Web chat', iconBg: 'bg-[#06b6d4]', delay: '0s' },
          { Icon: Phone, label: 'Phone agent', iconBg: 'bg-[#d946ef]', delay: '0.7s' },
          { Icon: MessageCircle, label: 'WhatsApp', iconBg: 'bg-[#84cc16]', delay: '1.4s' },
        ].map(({ Icon, label, iconBg, delay }) => (
          <div
            key={label}
            className="svc-channel-card flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-white backdrop-blur-xs"
            style={{ animationDelay: delay }}
          >
            <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-white shadow-sm ${iconBg}`}>
              <Icon className="h-3.5 w-3.5" />
            </span>
            <div className="min-w-0">
              <p className="truncate text-[11px] font-semibold text-white">{label}</p>
              <p className="flex items-center gap-1 text-[9.5px] text-cyan-200/90">
                <span
                  className="svc-live-pulse h-1.5 w-1.5 rounded-full bg-[#22d3ee]"
                  style={{ animationDelay: delay }}
                />
                Live
              </p>
            </div>
          </div>
        ))}

        <div className="flex items-center gap-2 rounded-xl border border-[#e5e2da] bg-white px-3 py-2.5 text-[10px] font-medium leading-tight text-[#1e293b]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#0891b2]" />
          <span>Complex cases route to humans</span>
        </div>
      </div>
    </div>
  );
}

function TerminalAgentVisual() {
  return (
    <div
      className="relative flex h-[228px] items-center justify-center overflow-hidden rounded-[20px] border border-[#fbcfe8] p-4 sm:p-5"
      style={{
        backgroundColor: '#fff5f9',
        backgroundImage:
          'linear-gradient(to right, rgba(219,39,119,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(219,39,119,0.065) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="w-full max-w-[390px] overflow-hidden rounded-xl border border-[#3d1d34] bg-[#1a0f18] text-white shadow-[0_22px_44px_-18px_rgba(190,24,93,0.42)]">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#251622] px-3.5 py-2">
          <span className="h-2 w-2 rounded-full bg-[#f472b6]" />
          <span className="h-2 w-2 rounded-full bg-[#a78bfa]" />
          <span className="h-2 w-2 rounded-full bg-[#22d3ee]" />
          <span className="ml-2 flex items-center gap-1.5 font-mono text-[10px] text-pink-200/80">
            <Terminal className="h-3 w-3 text-[#f472b6]" />
            admin ~/portfolio
          </span>
        </div>

        <div className="space-y-2 p-4 font-mono text-[10.5px] leading-snug">
          <p className="text-white">
            <span className="mr-1.5 text-[#f472b6]">&gt;</span>
            Add dynamic CMS section &amp; API
          </p>

          <p className="svc-term-1 flex items-center gap-2 text-[#f472b6]">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-pink-50/90">Schema &amp; RLS policies synced</span>
          </p>
          <p className="svc-term-2 flex items-center gap-2 text-[#f472b6]">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-pink-50/90">Plan: 3 components, 1 migration</span>
          </p>
          <p className="svc-term-3 flex items-center gap-2 text-[#f472b6]">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-pink-50/90">Card grid &amp; drawer CRUD built</span>
          </p>
          <p className="svc-term-4 flex items-center gap-2 text-[#f472b6]">
            <Check className="h-3 w-3 shrink-0" />
            <span className="text-pink-50/90">Build passes with zero errors</span>
          </p>

          <div className="flex items-center justify-between pt-2">
            <span className="svc-term-badge inline-flex items-center gap-1.5 rounded-md bg-[#db2777] px-2.5 py-1 text-[10px] font-semibold text-white shadow-[0_6px_16px_-4px_rgba(219,39,119,0.75)]">
              → Ready for review
            </span>
            <span className="svc-cursor h-3.5 w-1.5 rounded-[1px] bg-[#f472b6]" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FullStackFlowVisual() {
  return (
    <div
      className="relative flex h-[228px] flex-col items-center justify-center overflow-hidden rounded-[20px] border border-[#bfdbfe] p-4 sm:p-5"
      style={{
        backgroundColor: '#f4f8ff',
        backgroundImage:
          'linear-gradient(to right, rgba(37,99,235,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(37,99,235,0.065) 1px, transparent 1px)',
        backgroundSize: '24px 24px',
      }}
    >
      <div className="relative flex w-full max-w-[440px] items-center justify-between gap-2">
        {/* Frontend mini window */}
        <div className="relative z-10 w-[30%] rounded-xl border border-[#bfdbfe] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(37,99,235,0.24)]">
          <div className="mb-2 flex items-center gap-1 border-b border-[#eff6ff] pb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#93c5fd]" />
            <span className="h-1.5 w-1.5 rounded-full bg-[#60a5fa]" />
            <span className="ml-1 text-[8.5px] font-medium text-[#1d4ed8]">web app</span>
          </div>
          <div className="space-y-1.5">
            <div className="h-2 w-4/5 rounded-full bg-[#dbeafe]" />
            <div className="h-2 w-3/5 rounded-full bg-[#eff6ff]" />
            <div className="mt-2 h-4 w-1/2 rounded-md bg-[#2563eb]" />
          </div>
        </div>

        {/* Connector 1 */}
        <div className="relative h-px flex-1 border-t border-dashed border-[#60a5fa]">
          <span className="svc-packet-1 absolute -top-[4px] h-2 w-2 rounded-full bg-[#2563eb] shadow-[0_0_10px_2px_rgba(37,99,235,0.55)]" />
        </div>

        {/* API Card */}
        <div className="svc-node-api relative z-10 w-[28%] rounded-xl border border-[#bfdbfe] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(37,99,235,0.24)]">
          <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#dbeafe] text-[#1d4ed8]">
            <Server className="h-3 w-3" />
          </span>
          <p className="text-[11px] font-semibold text-[#111110]">API</p>
          <p className="mt-0.5 text-[9px] leading-tight text-[#475569]">
            Validated, role-checked
          </p>
        </div>

        {/* Connector 2 */}
        <div className="relative h-px flex-1 border-t border-dashed border-[#60a5fa]">
          <span className="svc-packet-2 absolute -top-[4px] h-2 w-2 rounded-full bg-[#1d4ed8] shadow-[0_0_10px_2px_rgba(29,78,216,0.55)]" />
        </div>

        {/* Database Card */}
        <div className="svc-node-db relative z-10 w-[28%] rounded-xl border border-[#bfdbfe] bg-white p-2.5 shadow-[0_12px_26px_-14px_rgba(37,99,235,0.24)]">
          <span className="mb-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-[#dbeafe] text-[#1d4ed8]">
            <Database className="h-3 w-3" />
          </span>
          <p className="text-[11px] font-semibold text-[#111110]">Postgres</p>
          <p className="mt-0.5 text-[9px] leading-tight text-[#475569]">
            Every row scoped
          </p>
        </div>
      </div>

      {/* Tenant pills */}
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        {['Client A', 'Client B', 'Client C'].map((name, i) => (
          <span
            key={name}
            className="svc-tenant-pulse inline-flex items-center gap-1 rounded-full border border-[#93c5fd] bg-white px-2.5 py-1 text-[9.5px] font-medium text-[#1e40af] shadow-xs"
            style={{ animationDelay: `${i * 0.75}s` }}
          >
            <Lock className="h-2.5 w-2.5 text-[#2563eb]" />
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
      className="relative flex h-[178px] items-center justify-center overflow-hidden rounded-[18px] border border-[#fed7aa] p-3.5"
      style={{
        backgroundColor: '#fff7f2',
        backgroundImage:
          'linear-gradient(to right, rgba(234,88,12,0.065) 1px, transparent 1px), linear-gradient(to bottom, rgba(234,88,12,0.065) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="relative flex w-full items-center gap-2.5">
        <div className="relative flex-1 rounded-xl border border-[#fed7aa] bg-white p-3 shadow-[0_12px_24px_-12px_rgba(234,88,12,0.22)]">
          <span className="absolute -top-2 left-3 rounded bg-[#ea580c] px-1.5 py-0.5 text-[8px] font-semibold text-white">
            24
          </span>
          <p className="text-[11.5px] font-semibold tracking-tight text-[#111110]">
            Book a session
          </p>
          <div className="relative mt-2.5 flex items-center gap-2">
            <span className="svc-ux-btn relative inline-flex rounded-md bg-[#1c1917] px-2.5 py-1 text-[9.5px] font-medium text-white">
              Continue
              <span className="svc-click-ring pointer-events-none absolute inset-0 rounded-md border-2 border-[#ea580c]" />
            </span>
            <span className="rounded bg-[#ea580c] px-1.5 py-0.5 text-[8px] font-semibold text-white">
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
              fill="#ea580c"
              stroke="#ffffff"
              strokeWidth="1.8"
            />
          </svg>

          <div className="svc-saved-pill mt-2.5 inline-flex items-center gap-1 rounded-full border border-[#fed7aa] bg-[#fff7ed] px-2 py-0.5 text-[8.5px] font-semibold text-[#c2410c]">
            <Check className="h-2.5 w-2.5" />
            Saved
          </div>
        </div>

        <div className="flex shrink-0 flex-col gap-2">
          <div className="rounded-xl border border-[#fed7aa] bg-white px-2.5 py-2 text-center shadow-xs">
            <p className="font-editorial text-[18px] leading-none text-[#c2410c]">Aa</p>
            <p className="mt-0.5 text-[7.5px] text-[#ea580c]/80">Serif</p>
          </div>
          <div className="flex flex-col items-center gap-1 rounded-xl border border-[#fed7aa] bg-white p-1.5 shadow-xs">
            <span className="svc-bp-desk flex h-5 w-5 items-center justify-center rounded-md">
              <Monitor className="h-3 w-3" />
            </span>
            <span className="svc-bp-mob flex h-5 w-5 items-center justify-center rounded-md">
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
      className="relative flex h-[178px] items-center justify-center overflow-hidden rounded-[18px] border border-[#d9f99d] p-3.5"
      style={{
        backgroundColor: '#f7fcef',
        backgroundImage:
          'linear-gradient(to right, rgba(101,163,13,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(101,163,13,0.08) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="flex w-full items-center gap-2.5">
        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#65a30d] text-white shadow-[0_12px_24px_-10px_rgba(101,163,13,0.55)]">
          <span className="svc-shield-ring absolute inset-0 rounded-2xl border-2 border-[#84cc16]/65" />
          <span className="svc-shield-ring-2 absolute inset-0 rounded-2xl border border-[#84cc16]/45" />
          <ShieldCheck className="h-5 w-5 text-white" />
        </div>

        <div className="relative min-w-0 flex-1 overflow-hidden rounded-xl border border-[#d9f99d] bg-white p-2.5 shadow-[0_10px_22px_-12px_rgba(101,163,13,0.2)]">
          <div className="svc-shimmer pointer-events-none absolute inset-y-0 w-16 -skew-x-12 bg-gradient-to-r from-transparent via-[#ecfccb]/70 to-transparent" />
          <p className="relative mb-2 flex items-center gap-1.5 border-b border-[#ecf5dc] pb-1.5 text-[9.5px] font-semibold text-[#365314]">
            <span className="svc-live-pulse h-1.5 w-1.5 rounded-full bg-[#65a30d]" />
            All checks passing
          </p>
          <div className="relative space-y-1.5">
            {checks.map((item, idx) => (
              <div key={item} className="flex items-center justify-between gap-2 text-[9px]">
                <span className="truncate text-[#3f4d2c]">{item}</span>
                <Check
                  className="svc-sec-check h-3 w-3 shrink-0 text-[#65a30d]"
                  style={{ animationDelay: `${idx * 0.45}s` }}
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
      className="relative flex h-[178px] flex-col justify-between overflow-hidden rounded-[18px] border border-[#99f6e4] p-3.5"
      style={{
        backgroundColor: '#f0fdfa',
        backgroundImage:
          'linear-gradient(to right, rgba(13,148,136,0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(13,148,136,0.07) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="relative grid flex-1 grid-cols-4 gap-1.5">
        {cols.map((col, idx) => (
          <div
            key={col}
            className={`rounded-lg border p-1.5 ${
              idx === 3
                ? 'svc-live-col border-[#5eead4] bg-[#ccfbf1]/55'
                : 'border-[#cceee8] bg-white/85'
            }`}
          >
            <p
              className={`text-center text-[7px] font-semibold uppercase tracking-wider ${
                idx === 3 ? 'text-[#0f766e]' : 'text-[#0f766e]/60'
              }`}
            >
              {col}
            </p>
          </div>
        ))}

        {/* Smooth lifted Kanban card */}
        <div className="svc-kanban-card pointer-events-none absolute top-6 z-10 w-[23%] rounded-lg border border-[#14b8a6]/70 bg-white px-1.5 py-2 shadow-[0_10px_22px_-8px_rgba(13,148,136,0.4)]">
          <div className="h-1 w-3/4 rounded-full bg-[#0d9488]" />
          <p className="mt-1 text-[8px] font-semibold leading-tight text-[#111110]">
            Booking flow
          </p>
        </div>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center -space-x-1.5">
          {['#06b6d4', '#db2777', '#2563eb', '#ea580c', '#65a30d'].map((bg, i) => (
            <span
              key={i}
              className="h-4 w-4 rounded-full border-2 border-white shadow-xs"
              style={{ backgroundColor: bg }}
            />
          ))}
        </div>
        <span className="svc-release-badge inline-flex items-center gap-1 rounded-full bg-[#0d9488] px-2 py-0.5 text-[8.5px] font-semibold text-white shadow-xs">
          <Check className="h-2.5 w-2.5" />
          Release shipped
        </span>
      </div>
    </div>
  );
}
