import type { Metadata, Viewport } from 'next';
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

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://irfanhasan.xyz'),
  title: {
    default: 'Irfan Hasan — Full-Stack Software & Applied AI Engineer',
    template: '%s | Irfan Hasan',
  },
  description:
    'Portfolio of Irfan Hasan (irfanhasan.xyz). Full-Stack Software & Applied AI Engineer building resilient web platforms with Next.js, NestJS, PostgreSQL, Supabase, TypeScript, and trustworthy AI workflows.',
  keywords: [
    'Irfan Hasan',
    'Full-Stack Software Engineer',
    'Applied AI Engineer',
    'Next.js Developer',
    'NestJS Developer',
    'PostgreSQL',
    'Supabase',
    'TypeScript',
    'SaaS Architect',
    'RAG Engineering',
    'Web Developer Portfolio',
  ],
  authors: [{ name: 'Irfan Hasan', url: 'https://irfanhasan.xyz' }],
  creator: 'Irfan Hasan',
  publisher: 'Irfan Hasan',
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Irfan Hasan — Full-Stack Software & Applied AI Engineer',
    description:
      'Building resilient web platforms, NestJS backends, PostgreSQL architectures, and applied AI tools from architecture to production.',
    url: 'https://irfanhasan.xyz',
    siteName: 'Irfan Hasan',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Irfan Hasan — Full-Stack Software & Applied AI Engineer',
    description:
      'Full-stack web platforms, NestJS APIs, Supabase PostgreSQL, and applied AI systems built end to end.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': 'https://irfanhasan.xyz/#person',
      name: 'Irfan Hasan',
      url: 'https://irfanhasan.xyz',
      image: 'https://irfanhasan.xyz/images/irfan-portrait.png',
      jobTitle: 'Full-Stack Software & Applied AI Engineer',
      sameAs: ['https://github.com/ridoytech'],
      knowsAbout: [
        'Next.js',
        'React',
        'TypeScript',
        'NestJS',
        'Node.js',
        'PostgreSQL',
        'Supabase',
        'Prisma',
        'Redis',
        'Docker',
        'Applied AI',
        'RAG',
        'pgvector',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://irfanhasan.xyz/#website',
      url: 'https://irfanhasan.xyz',
      name: 'Irfan Hasan',
      description:
        'Portfolio and engineering notes of Irfan Hasan — Full-Stack Software & Applied AI Engineer.',
      publisher: { '@id': 'https://irfanhasan.xyz/#person' },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${instrumentSerif.variable} ${inter.variable} ${bebasNeue.variable}`}>
      <body className="min-h-screen bg-[#ffffff] text-[#111110] antialiased selection:bg-[#111110] selection:text-[#ffffff]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
