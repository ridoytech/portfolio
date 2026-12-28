import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PortfolioHomeClient from '@/components/PortfolioHomeClient';
import Footer from '@/components/Footer';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Irfan Hasan (Hridoy) — Junior Software Developer & Full-Stack Engineer',
  description:
    'Irfan Hasan (also known as Hridoy) is a Junior Software Developer at SETS Tech in Dhaka, Bangladesh. Explore web platforms built with Next.js, NestJS, PostgreSQL, Supabase, and Applied AI.',
  alternates: { canonical: '/' },
};

export default async function HomePage() {
  const data = await fetchPortfolio();

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <HeroSection settings={data.site_settings} stats={data.hero_stats} />
      <PortfolioHomeClient data={data} />
      <Footer settings={data.site_settings} />
    </main>
  );
}
