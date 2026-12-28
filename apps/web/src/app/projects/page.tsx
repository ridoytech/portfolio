import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectsDirectoryClient from '@/components/ProjectsDirectoryClient';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Projects & Case Studies by Irfan Hasan (Hridoy)',
  description:
    'Commercial web platforms, NestJS backends, and full-stack case studies contributed to by Irfan Hasan (Hridoy), Junior Software Developer at SETS Tech.',
  alternates: { canonical: '/projects' },
};

export default async function ProjectsPage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <header className="hero-enter" style={{ animationDelay: '40ms' }}>
          <span className="inline-flex rounded-full border border-[#e7e5df] bg-white px-3.5 py-1 text-[12px] font-medium text-[#5f5e59]">
            Portfolio index
          </span>
          <h1 className="font-editorial mt-4 text-[52px] leading-[1.02] text-[#111110] md:text-[68px]">
            Selected <span className="italic">projects</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#5f5e59]">
            Every project below is dynamically managed from the admin panel — filter by type or open any case study.
          </p>
        </header>

        <ProjectsDirectoryClient projects={data.projects} />
      </section>
      <Footer settings={data.site_settings} />
    </main>
  );
}
