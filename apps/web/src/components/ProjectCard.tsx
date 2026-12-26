import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import DeviceShowcase from './DeviceShowcase';
import type { ProjectItem } from '@/lib/types';

interface ProjectCardProps {
  project: ProjectItem;
  headingLevel?: 'h2' | 'h3';
}

/**
 * Borderless 3-Column Editorial Showcase Card:
 * Zero nested boxes — clean 16:10 mockup floating directly on the warm ivory
 * canvas, Instrument Serif title, crisp circular arrow, quiet hairline metadata row.
 */
export default function ProjectCard({ project, headingLevel = 'h3' }: ProjectCardProps) {
  const Heading = headingLevel;
  const industryLabel = (project.industry || project.category || project.project_type)
    .split('/')[0]
    .trim();
  const stackSummary = (project.tech_stack || []).slice(0, 2).join(', ');

  return (
    <article className="group flex h-full flex-col">
      {/* Unobstructed mockup stage floating on the canvas */}
      <Link
        href={`/projects/${project.slug}`}
        className="relative block overflow-hidden rounded-[20px] shadow-[0_14px_36px_-26px_rgba(17,17,16,0.22)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_26px_54px_-26px_rgba(17,17,16,0.3)]"
      >
        <DeviceShowcase
          title={project.title}
          coverImage={project.cover_image_url}
          desktopImage={project.case_study?.desktop_image}
          mobileImage={project.case_study?.mobile_image}
          mockupMode={project.case_study?.mockup_mode}
          size="compact"
          framed
        />

        {/* Subtle hover-only floating pill */}
        <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#111110]/90 px-3.5 py-1.5 text-[11.5px] font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-300 translate-y-1 group-hover:translate-y-0 group-hover:opacity-100">
          Case study
          <ArrowUpRight className="h-3 w-3" />
        </span>
      </Link>

      {/* Borderless editorial typography directly on #fafaf8 */}
      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/projects/${project.slug}`} className="min-w-0 flex-1">
            <Heading className="font-editorial text-[28px] leading-[1.08] tracking-[-0.01em] text-[#111110] transition-opacity duration-200 group-hover:opacity-80 xl:text-[30px]">
              {project.title}
            </Heading>
          </Link>

          <Link
            href={`/projects/${project.slug}`}
            aria-label={`Read ${project.title} case study`}
            className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dbd8cf] bg-transparent text-[#111110] transition-all duration-300 group-hover:border-[#2347c5] group-hover:bg-[#2347c5] group-hover:text-white"
          >
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
          </Link>
        </div>

        <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.52] text-[#5f5e59]">
          {project.tagline || project.problem_headline}
        </p>

        {/* Single calm hairline metadata row */}
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between gap-3 border-t border-[#e7e5df] pt-3 text-[12px] text-[#7c7a72]">
            <p className="truncate">
              <span className="font-medium text-[#3b3a36]">{industryLabel}</span>
              {stackSummary && (
                <>
                  <span className="mx-1.5 text-[#c8c5bc]">·</span>
                  <span>{stackSummary}</span>
                </>
              )}
            </p>

            {project.live_url ? (
              <a
                href={project.live_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 font-medium text-[#111110] transition-opacity hover:opacity-70"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Live
                <ArrowUpRight className="h-3 w-3" />
              </a>
            ) : (
              <span className="shrink-0 tabular-nums">{project.date_range}</span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
