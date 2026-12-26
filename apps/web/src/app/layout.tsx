import type { Metadata } from 'next';
import { Bebas_Neue, Instrument_Serif, Inter } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-bebas-neue',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Irfan Hasan — Full-Stack Software & Applied AI Engineer',
  description:
    'Portfolio of Irfan Hasan (irfanhasan.xyz). Crafting calm, high-trust web products with Next.js, NestJS, PostgreSQL, Supabase, and applied AI.',
  metadataBase: new URL('https://irfanhasan.xyz'),
  openGraph: {
    title: 'Irfan Hasan — Full-Stack Software & Applied AI Engineer',
    description:
      'Building resilient web platforms, NestJS backends, and applied AI tools from architecture to production.',
    url: 'https://irfanhasan.xyz',
    siteName: 'Irfan Hasan',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable} ${bebasNeue.variable}`}>
      <body className="min-h-screen bg-[#ffffff] text-[#111110] antialiased selection:bg-[#111110] selection:text-[#ffffff]">
        {children}
      </body>
    </html>
  );
}
