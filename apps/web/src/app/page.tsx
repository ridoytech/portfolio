import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import PortfolioHomeClient from '@/components/PortfolioHomeClient';
import Footer from '@/components/Footer';
import { fetchPortfolio } from '@/lib/api';

export const dynamic = 'force-dynamic';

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
