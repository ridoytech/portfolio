import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Irfan Hasan — Full-Stack Software & Applied AI Engineer',
    short_name: 'Irfan Hasan',
    description:
      'Portfolio of Irfan Hasan (irfanhasan.xyz). Full-stack web platforms built with Next.js, NestJS, PostgreSQL, Supabase, and applied AI.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#111110',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
      {
        src: '/apple-icon',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
