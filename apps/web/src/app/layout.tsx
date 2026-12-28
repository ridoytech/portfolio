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
    default: 'Irfan Hasan (Hridoy) — Junior Software Developer & Full-Stack Engineer',
    template: '%s | Irfan Hasan',
  },
  description:
    'Official portfolio of Irfan Hasan (Hridoy), Junior Software Developer at SETS Tech based in Dhaka, Bangladesh. Building web applications with Next.js, React, TypeScript, NestJS, PostgreSQL, Supabase, and Applied AI.',
  keywords: [
    'Irfan Hasan',
    'Irfan Hasan Hridoy',
    'Irfan Hasan Ridoy',
    'Hridoy',
    'Hridoy Developer',
    'Irfan Hasan Developer',
    'Irfan Hasan Portfolio',
    'Irfan Hasan Bangladesh',
    'Irfan Hasan Dhaka',
    'Irfan Hasan SETS Tech',
    'irfanhasan.xyz',
    'ridoytech',
    'Junior Software Developer',
    'Junior Software Developer Bangladesh',
    'Full-Stack Software Engineer',
    'Next.js Developer Bangladesh',
    'NestJS Developer',
    'React Developer Dhaka',
    'TypeScript Developer',
    'PostgreSQL Supabase Developer',
    'Applied AI Developer',
    'SETS Tech',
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
    title: 'Irfan Hasan (Hridoy) — Junior Software Developer & Full-Stack Engineer',
    description:
      'Official portfolio of Irfan Hasan (Hridoy), Junior Software Developer at SETS Tech. Next.js, NestJS, TypeScript, PostgreSQL, Supabase & Applied AI.',
    url: 'https://irfanhasan.xyz',
    siteName: 'Irfan Hasan',
    locale: 'en_US',
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Irfan Hasan (Hridoy) — Junior Software Developer',
    description:
      'Official portfolio of Irfan Hasan (Hridoy). Full-stack web platforms built with Next.js, NestJS, PostgreSQL, Supabase & Applied AI.',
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
      alternateName: ['Irfan Hasan Hridoy', 'Hridoy', 'Irfan Hasan Ridoy', 'irfanhasan', 'ridoytech'],
      url: 'https://irfanhasan.xyz',
      image: 'https://irfanhasan.xyz/images/irfan-portrait.png',
      email: 'mailto:ridoy101090@gmail.com',
      telephone: '+8801989548330',
      jobTitle: 'Junior Software Developer',
      description:
        'Irfan Hasan (Hridoy) is a Junior Software Developer at SETS Tech based in Dhaka, Bangladesh, specializing in Next.js, React, TypeScript, NestJS, PostgreSQL, and Supabase.',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Dhaka',
        addressCountry: 'BD',
      },
      worksFor: {
        '@type': 'Organization',
        name: 'SETS Tech',
        url: 'https://setstech.co.uk/',
      },
      sameAs: ['https://github.com/ridoytech', 'https://setstech.co.uk/'],
      knowsAbout: [
        'Irfan Hasan',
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
        'PHP',
        'Laravel',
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
      alternateName: 'Irfan Hasan Hridoy Portfolio',
      description:
        'Official portfolio and engineering notes of Irfan Hasan (Hridoy) — Junior Software Developer at SETS Tech.',
      publisher: { '@id': 'https://irfanhasan.xyz/#person' },
      inLanguage: 'en',
    },
    {
      '@type': 'ProfilePage',
      '@id': 'https://irfanhasan.xyz/#profilepage',
      url: 'https://irfanhasan.xyz',
      name: 'Irfan Hasan (Hridoy) — Portfolio',
      isPartOf: { '@id': 'https://irfanhasan.xyz/#website' },
      mainEntity: { '@id': 'https://irfanhasan.xyz/#person' },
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
