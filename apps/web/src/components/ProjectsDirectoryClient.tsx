'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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
              {project.cover_image_url && (
                <Link href={`/projects/${project.slug}`} className="block overflow-hidden border-b border-[#efede7] bg-[#f6f5f1]">
                  <img
                    src={project.cover_image_url}
                    alt={`${project.title} preview`}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                  />
                </Link>
              )}
              <div className="p-7 pb-0">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#f2f1ed] px-3 py-1 text-[11.5px] font-medium text-[#5f5e59]">
                    {project.project_type}
                  </span>
                  <span className="text-[12px] text-[#8e8c84]">{project.date_range}</span>
                </div>
                <h2 className="mt-4 text-[21px] font-semibold text-[#111110]">{project.title}</h2>
                <p className="mt-2 text-[14px] leading-relaxed text-[#5f5e59]">
                  {project.problem_headline}
                </p>
                {project.impact_summary && (
                  <p className="mt-4 rounded-xl bg-[#fafaf8] px-3.5 py-2.5 text-[12.5px] font-medium text-[#111110]">
                    {project.impact_summary}
                  </p>
                )}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {(project.tech_stack || []).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#e7e5df] px-2.5 py-0.5 text-[11.5px] text-[#5f5e59]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-[#f0eee8] px-7 py-5">
              <Link
                href={`/projects/${project.slug}`}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#111110] px-4 py-2 text-[12.5px] font-medium text-white"
              >
                Case study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-[#e7e5df] bg-white px-4 py-2 text-[12.5px] font-medium text-[#111110]"
                >
                  Live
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
