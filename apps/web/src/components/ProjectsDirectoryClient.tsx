'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, TrendingUp } from 'lucide-react';
import DeviceShowcase from './DeviceShowcase';
import type { ProjectItem } from '@/lib/types';

export default function ProjectsDirectoryClient({ projects }: { projects: ProjectItem[] }) {
  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.project_type)))];
  const [selected, setSelected] = useState('All');

  const filtered =
    selected === 'All' ? projects : projects.filter((p) => p.project_type === selected);

  return (
    <div>
      <div className="mt-10 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelected(cat)}
            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all ${
              selected === cat
                ? 'border-[#111110] bg-[#111110] text-white'
                : 'border-[#e7e5df] bg-white text-[#5f5e59] hover:border-[#111110] hover:text-[#111110]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="editorial-card flex flex-col justify-between overflow-hidden rounded-[26px]"
          >
            <div>
              <Link href={`/projects/${project.slug}`} className="group block">
                <DeviceShowcase
                  title={project.title}
                  badge={project.project_type}
                  coverImage={project.cover_image_url}
                  desktopImage={project.case_study?.desktop_image}
                  mobileImage={project.case_study?.mobile_image}
                  mockupMode={project.case_study?.mockup_mode}
                  compact
                />
              </Link>
              <div className="px-6 pt-5">
                {project.project_type && (
                  <span className="mb-2.5 inline-flex items-center rounded-full bg-[#f2f1ed] px-2.5 py-0.5 text-[11px] font-medium text-[#5f5e59]">
                    {project.project_type}
                  </span>
                )}
                <Link href={`/projects/${project.slug}`} className="group block">
                  <h2 className="text-[19px] font-semibold leading-[1.28] tracking-[-0.015em] text-[#111110] group-hover:underline">
                    {project.problem_headline}
                  </h2>
                </Link>
                {project.impact_summary && (
                  <p className="mt-3 flex items-start gap-2 text-[13px] leading-snug text-[#5f5e59]">
                    <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111110]" />
                    <span>{project.impact_summary}</span>
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(project.tech_stack || []).slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#e7e5df] bg-[#fafaf8] px-2.5 py-0.5 text-[11.5px] font-medium text-[#5f5e59]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className={`mt-6 grid gap-2.5 px-6 pb-6 ${project.live_url ? 'grid-cols-2' : 'grid-cols-1'}`}>
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#111110] px-4 py-2.5 text-[13px] font-medium text-white hover:bg-[#2a2a28]"
              >
                Case study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#111110] bg-white px-4 py-2.5 text-[13px] font-medium text-[#111110] hover:bg-[#111110] hover:text-white"
                >
                  Live site
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
