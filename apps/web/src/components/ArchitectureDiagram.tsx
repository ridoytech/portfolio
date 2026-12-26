import React from 'react';

export interface ArchitectureData {
  frontend?: { title: string; subtitle: string };
  admin?: { title: string; subtitle: string };
  api?: { title: string; subtitle: string };
  db?: { title: string; subtitle: string };
  services?: { title: string; subtitle: string }[];
  caption?: string;
}

/**
 * Clean editorial system architecture diagram mirroring the structured box-and-arrow
 * technical diagram on the reference case study page, using Irfan's warm monochrome palette.
 */
export default function ArchitectureDiagram({ data }: { data?: ArchitectureData }) {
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
    <div className="rounded-[24px] border border-[#e7e5df] bg-[#f4f3ef] p-6 md:p-8">
      <div className="grid items-center gap-4 lg:grid-cols-12">
        {/* Left column: Frontend + Admin */}
        <div className="space-y-3 lg:col-span-4">
          <div className="rounded-2xl border border-[#e1dfd7] bg-white p-4 shadow-xs">
            <p className="text-[13.5px] font-semibold text-[#111110]">{frontend.title}</p>
            <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">{frontend.subtitle}</p>
          </div>
          <div className="rounded-2xl border border-[#e1dfd7] bg-white p-4 shadow-xs">
            <p className="text-[13.5px] font-semibold text-[#111110]">{admin.title}</p>
            <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">{admin.subtitle}</p>
          </div>
        </div>

        {/* Connector arrow */}
        <div className="hidden justify-center lg:col-span-1 lg:flex" aria-hidden="true">
          <span className="h-px w-full bg-[#111110]/35" />
        </div>

        {/* Center Highlight: Core API */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-[#2d2c28] bg-[#191917] p-5 text-white shadow-[0_14px_28px_-14px_rgba(17,17,16,0.38)]">
            <p className="text-[14px] font-semibold">{api.title}</p>
            <p className="mt-1 text-[12px] leading-snug text-white/75">{api.subtitle}</p>
          </div>
        </div>

        {/* Connector arrow */}
        <div className="hidden justify-center lg:col-span-1 lg:flex" aria-hidden="true">
          <span className="h-px w-full bg-[#111110]/35" />
        </div>

        {/* Right: Database */}
        <div className="lg:col-span-3">
          <div className="rounded-2xl border border-[#d6d3cb] bg-white p-4 shadow-xs">
            <p className="text-[13.5px] font-semibold text-[#111110]">{db.title}</p>
            <p className="mt-1 text-[12px] leading-snug text-[#5f5e59]">{db.subtitle}</p>
          </div>
        </div>
      </div>

      {/* Bottom vertical connector hint + supporting services */}
      <div className="mt-5 grid gap-3 border-t border-[#e1dfd7] pt-5 sm:grid-cols-3">
        {services.slice(0, 3).map((srv) => (
          <div key={srv.title} className="rounded-xl border border-[#e1dfd7] bg-white/80 p-3.5">
            <p className="text-[13px] font-semibold text-[#111110]">{srv.title}</p>
            <p className="mt-0.5 text-[11.5px] text-[#5f5e59]">{srv.subtitle}</p>
          </div>
        ))}
      </div>

      {data?.caption && (
        <p className="mt-4 text-[12.5px] font-medium text-[#5f5e59]">{data.caption}</p>
      )}
    </div>
  );
}
