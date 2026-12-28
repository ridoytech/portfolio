import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactPageClient from '@/components/ContactPageClient';
import { fetchPortfolio } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Contact Irfan Hasan (Hridoy)',
  description:
    'Contact Irfan Hasan (Hridoy), Junior Software Developer at SETS Tech, Dhaka, Bangladesh. Email ridoy101090@gmail.com, WhatsApp, or send a direct message.',
  alternates: { canonical: '/contact' },
};

export default async function ContactPage() {
  const data = await fetchPortfolio();
  const currentRole = data.experiences.find((e) => e.is_current) || data.experiences[0] || null;

  return (
    <main className="min-h-screen bg-[#ffffff]">
      <Navbar settings={data.site_settings} />
      <ContactPageClient settings={data.site_settings} currentRole={currentRole} />
      <Footer settings={data.site_settings} />
    </main>
  );
}
