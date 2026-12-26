import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, Github } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { fetchPortfolio, fetchProjectBySlug } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [data, project] = await Promise.all([fetchPortfolio(), fetchProjectBySlug(slug)]);

  if (!project) notFound();

  const cs = project.case_study || {};

  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <Navbar settings={data.site_settings} />
      <article className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-20">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#5f5e59] hover:text-[#111110]"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-[#f2f1ed] px-3 py-1 text-[12px] font-medium text-[#5f5e59]">
            {project.project_type}
          </span>
          <span className="rounded-full border border-[#e7e5df] bg-white px-3 py-1 text-[12px] text-[#5f5e59]">
            {project.status}
          </span>
          <span className="text-[13px] text-[#8e8c84]">{project.date_range}</span>
        </div>

        <h1 className="font-editorial mt-5 text-[48px] leading-[1.02] text-[#111110] md:text-[64px]">
          {project.title}
        </h1>
        <p className="mt-4 text-[18px] leading-relaxed text-[#5f5e59]">
          {project.problem_headline}
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {project.live_url && (
            <a
              href={project.live_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-6 py-3 text-[13.5px] font-medium text-white"
            >
              Visit live site
              <ArrowUpRight className="h-4 w-4" />
            </a>
          )}
          {project.github_url && (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#e7e5df] bg-white px-6 py-3 text-[13.5px] font-medium text-[#111110]"
            >
              <Github className="h-4 w-4" />
              Source code
            </a>
          )}
        </div>

        {project.cover_image_url && (
          <div className="mt-10 overflow-hidden rounded-[28px] border border-[#e7e5df] bg-white shadow-[0_24px_54px_-28px_rgba(17,17,16,0.16)]">
            <img
              src={project.cover_image_url}
              alt={`${project.title} showcase`}
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-10 grid gap-4 rounded-[26px] border border-[#e7e5df] bg-white p-7 sm:grid-cols-3">
          <div>
            <p className="text-[12px] text-[#8e8c84]">Role</p>
            <p className="mt-1 text-[14.5px] font-semibold text-[#111110]">{project.role}</p>
          </div>
          <div>
            <p className="text-[12px] text-[#8e8c84]">Client / Context</p>
            <p className="mt-1 text-[14.5px] font-semibold text-[#111110]">
              {project.client_name || 'Independent'}
            </p>
          </div>
          <div>
            <p className="text-[12px] text-[#8e8c84]">Industry</p>
            <p className="mt-1 text-[14.5px] font-semibold text-[#111110]">
              {project.industry || project.category}
            </p>
          </div>
        </div>

        {project.impact_summary && (
          <div className="mt-8 rounded-[24px] bg-[#111110] p-7 text-white">
            <p className="text-[12px] text-white/60">Outcome</p>
            <p className="font-editorial mt-2 text-[30px] leading-snug">
              {project.impact_summary}
            </p>
          </div>
        )}

        <div className="mt-10 space-y-8 text-[15.5px] leading-relaxed text-[#3b3a36]">
          {cs.in_short && (
            <section>
              <h2 className="font-editorial text-[30px] text-[#111110]">In short</h2>
              <p className="mt-2">{cs.in_short}</p>
            </section>
          )}
          {cs.challenge && (
            <section>
              <h2 className="font-editorial text-[30px] text-[#111110]">The challenge</h2>
              <p className="mt-2">{cs.challenge}</p>
            </section>
          )}
          {cs.solution && (
            <section>
              <h2 className="font-editorial text-[30px] text-[#111110]">The solution</h2>
              <p className="mt-2">{cs.solution}</p>
            </section>
          )}

          {project.highlights?.length > 0 && (
            <section>
              <h2 className="font-editorial text-[30px] text-[#111110]">Key highlights</h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#f2f1ed] text-[#111110]">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section>
            <h2 className="font-editorial text-[30px] text-[#111110]">Tech stack</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {(project.tech_stack || []).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[#e7e5df] bg-white px-4 py-1.5 text-[13px] font-medium text-[#111110]"
                >
                  {t}
                </span>
              ))}
            </div>
          </section>
        </div>
      </article>
      <Footer settings={data.site_settings} />
    </main>
  );
}
