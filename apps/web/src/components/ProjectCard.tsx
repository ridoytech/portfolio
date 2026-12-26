import Link from 'next/link';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import DeviceShowcase from './DeviceShowcase';
import type { ProjectItem } from '@/lib/types';

interface ProjectCardProps {
  project: ProjectItem;
  headingLevel?: 'h2' | 'h3';
}

export default function ProjectCard({ project, headingLevel = 'h3' }: ProjectCardProps) {
  const Heading = headingLevel;
  const industryLabel = (project.industry || project.category || project.project_type)
    .split('/')[0]
    .trim();
  const stack = project.tech_stack || [];
  const visibleStack = stack.slice(0, 3);
  const extraStackCount = Math.max(0, stack.length - visibleStack.length);

  return (
    <article className="group flex h-full flex-col rounded-[28px] border border-[#e7e5df] bg-white p-2.5 shadow-[0_10px_30px_-24px_rgba(17,17,16,0.14)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-[#d2cec3] hover:shadow-[0_26px_54px_-28px_rgba(17,17,16,0.22)]">
      {/* Gallery-framed mockup */}
      <Link href={`/projects/${project.slug}`} className="block">
        <DeviceShowcase
          title={project.title}
          coverImage={project.cover_image_url}
          desktopImage={project.case_study?.desktop_image}
          mobileImage={project.case_study?.mobile_image}
          mockupMode={project.case_study?.mockup_mode}
          size="compact"
          framed
        />
      </Link>

      {/* Calm, structured editorial body */}
      <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
        {/* Whisper-quiet eyebrow meta */}
        <div className="flex items-center justify-between gap-3 text-[11px] font-medium uppercase tracking-[0.06em] text-[#8e8c84]">
          <span className="truncate">{industryLabel}</span>
          <span className="shrink-0 tabular-nums">{project.date_range}</span>
        </div>

        {/* Crisp title + 2-line description */}
        <Link href={`/projects/${project.slug}`} className="mt-1.5 block">
          <Heading className="text-[20px] font-semibold leading-[1.2] tracking-[-0.025em] text-[#111110] transition-colors group-hover:text-[#2f2e2a]">
            {project.title}
          </Heading>
          <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.55] text-[#5f5e59]">
            {project.problem_headline}
          </p>
        </Link>

        {/* Tonal outcome bar */}
        {project.impact_summary && (
          <div
            title={project.impact_summary}
            className="mt-3.5 flex items-center gap-2 rounded-xl border border-[#efede7] bg-[#fafaf8] px-3 py-2 text-[12px] font-medium text-[#2c2b28]"
          >
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#111110] shadow-[0_1px_2px_rgba(17,17,16,0.06)]">
              <TrendingUp className="h-3 w-3" />
            </span>
            <span className="line-clamp-1">{project.impact_summary}</span>
          </div>
        )}

        {/* Strict single-row tech pills (never wraps awkwardly) */}
        {visibleStack.length > 0 && (
          <div className="mt-3.5 flex items-center gap-1.5 overflow-hidden whitespace-nowrap">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#eceae3] bg-[#fafaf8] px-2 py-0.5 text-[11px] font-medium text-[#5f5e59]"
              >
                {tech}
              </span>
            ))}
            {extraStackCount > 0 && (
              <span className="px-1 text-[11px] font-medium text-[#8e8c84]">
                +{extraStackCount}
              </span>
            )}
          </div>
        )}

        {/* Balanced hairline footer action row */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-2 border-t border-[#f0eee8] pt-3">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#111110] transition-colors"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#e7e5df] bg-[#fafaf8] text-[#111110] transition-all duration-200 group-hover:border-[#111110] group-hover:bg-[#111110] group-hover:text-white">
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
              </span>
              <span>Read case study</span>
            </Link>

            {project.live_url ? (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-3 py-1.5 text-[11.5px] font-medium text-[#2c2b28] transition-colors hover:border-[#111110] hover:text-[#111110]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Live site
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f4f3ef] px-2.5 py-1 text-[11px] font-medium text-[#6f6d66]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#111110]/35" aria-hidden="true" />
                {project.status || 'Live'}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
