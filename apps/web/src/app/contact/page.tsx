import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PortfolioHomeClient from '@/components/PortfolioHomeClient';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Irfan Hasan for full-stack software engineering, Next.js + NestJS platforms, applied AI projects, or advisory.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <div className="pt-4">
        <PortfolioHomeClient data={{ ...data, projects: [], services: [], approaches: [], experiences: [], impact_metrics: [], testimonials: [], skill_categories: [], blog_posts: [], research_items: [] }} />
      </div>
      <Footer settings={data.site_settings} />
    </main>
  );
}
