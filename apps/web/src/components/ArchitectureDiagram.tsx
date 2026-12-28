import React from 'react';
import Reveal from './Reveal';

export interface ArchitectureData {
  frontend?: { title: string; subtitle: string };
  admin?: { title: string; subtitle: string };
  api?: { title: string; subtitle: string };
  db?: { title: string; subtitle: string };
  services?: { title: string; subtitle: string }[];
  caption?: string;
}

/**
 * Animated editorial system architecture diagram with continuous GPU data-packet
 * flow between Frontend/Admin -> Core API -> Database, synced to each project's accent.
 */
export default function ArchitectureDiagram({
  data,
  accentColor = '#0d9488',
}: {
  data?: ArchitectureData;
  accentColor?: string;
}) {
  const frontend = data?.frontend || {
    title: 'Next.js Frontend',
    subtitle: 'Public pages, SSR, booking & responsive UI',
  };
  const admin = data?.admin || {
    title: 'Admin CMS Dashboard',
    subtitle: 'Dynamic CRUD, media & inquiry inbox',
  };
  const api = data?.api || {
    title: 'NestJS API Layer',
    subtitle: 'Validation, RBAC & core services',
  };
  const db = data?.db || {
    title: 'PostgreSQL',
    subtitle: 'Supabase · RLS & Prisma',
  };
  const services = data?.services?.length
    ? data.services
    : [
        { title: 'Encrypted Storage', subtitle: 'Media & assets at rest' },
        { title: 'Email & Webhooks', subtitle: 'Alerts & confirmations' },
        { title: 'Redis / AI Engine', subtitle: 'Caching & smart intake' },
      ];

  return (
    <div
      className="relative overflow-hidden rounded-[24px] border border-[#e3e0d8] bg-[#f7f6f2] p-6 md:p-8"
      style={{
        backgroundImage:
          'radial-gradient(rgba(17,17,16,0.065) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <div className="grid items-center gap-4 lg:grid-cols-12">
        {/* Left column: Frontend + Admin */}
        <div className="space-y-3 lg:col-span-4">
          <Reveal variant="left" delay={40}>
            <div className="group rounded-2xl border border-[#e1dfd7] bg-white p-4 shadow-[0_8px_20px_-14px_rgba(17,17,16,0.16)] transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13.5px] font-semibold text-[#111110]">{frontend.title}</p>
                <span
                  className="h-2 w-2 shrink-0 rounded-full animate-pulse"
                  style={{ backgroundColor: accentColor }}
                />
              </div>
              <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">{frontend.subtitle}</p>
            </div>
          </Reveal>
          <Reveal variant="left" delay={120}>
            <div className="group rounded-2xl border border-[#e1dfd7] bg-white p-4 shadow-[0_8px_20px_-14px_rgba(17,17,16,0.16)] transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13.5px] font-semibold text-[#111110]">{admin.title}</p>
                <span
                  className="h-2 w-2 shrink-0 rounded-full opacity-75 animate-pulse"
                  style={{ backgroundColor: accentColor, animationDelay: '0.7s' }}
                />
              </div>
              <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">{admin.subtitle}</p>
            </div>
          </Reveal>
        </div>

        {/* Connector arrow 1 with gliding packet */}
        <div className="relative hidden items-center justify-center lg:col-span-1 lg:flex" aria-hidden="true">
          <span className="h-[2px] w-full rounded-full bg-[#d8d5cc]" />
          <span
            className="arch-packet absolute left-0 h-2.5 w-2.5 rounded-full shadow-sm"
            style={{ backgroundColor: accentColor }}
          />
        </div>

        {/* Center Highlight: Core API */}
        <div className="lg:col-span-3">
          <Reveal variant="scale" delay={160}>
            <div
              className="arch-api-pulse relative overflow-hidden rounded-2xl border border-[#2d2c28] bg-[#141413] p-5 text-white shadow-[0_18px_36px_-16px_rgba(17,17,16,0.48)]"
              style={{ borderTop: `3px solid ${accentColor}` }}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[14px] font-semibold">{api.title}</p>
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span
                    className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-65"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span
                    className="relative inline-flex h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                </span>
              </div>
              <p className="mt-1.5 text-[12px] leading-snug text-white/75">{api.subtitle}</p>
            </div>
          </Reveal>
        </div>

        {/* Connector arrow 2 with gliding packet */}
        <div className="relative hidden items-center justify-center lg:col-span-1 lg:flex" aria-hidden="true">
          <span className="h-[2px] w-full rounded-full bg-[#d8d5cc]" />
          <span
            className="arch-packet absolute left-0 h-2.5 w-2.5 rounded-full shadow-sm"
            style={{ backgroundColor: accentColor, animationDelay: '1.1s' }}
          />
        </div>

        {/* Right: Database */}
        <div className="lg:col-span-3">
          <Reveal variant="right" delay={240}>
            <div className="arch-node-sync rounded-2xl border border-[#d6d3cb] bg-white p-4 shadow-[0_10px_24px_-14px_rgba(17,17,16,0.18)]">
              <div className="flex items-center justify-between gap-2">
                <p className="text-[13.5px] font-semibold text-[#111110]">{db.title}</p>
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: '#10b981' }}
                />
              </div>
              <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">{db.subtitle}</p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom supporting services with staggered reveal */}
      <div className="mt-5 grid gap-3 border-t border-[#e1dfd7] pt-5 sm:grid-cols-3">
        {services.slice(0, 3).map((srv, idx) => (
          <Reveal key={srv.title} variant="up" delay={120 + idx * 80}>
            <div className="h-full rounded-xl border border-[#e1dfd7] bg-white/95 p-3.5 shadow-[0_6px_16px_-14px_rgba(17,17,16,0.2)] transition-transform duration-200 hover:-translate-y-0.5">
              <div className="flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: accentColor }}
                />
                <p className="text-[13px] font-semibold text-[#111110]">{srv.title}</p>
              </div>
              <p className="mt-1 text-[11.5px] text-[#5f5e59]">{srv.subtitle}</p>
            </div>
          </Reveal>
        ))}
      </div>

      {data?.caption && (
        <p className="mt-4 text-[12.5px] font-medium text-[#5f5e59]">{data.caption}</p>
      )}
    </div>
  );
}
