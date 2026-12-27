import Link from 'next/link';
import { Github, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';

export default function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="border-t border-[#e7e5df] bg-[#ffffff] py-16">
      <div className="mx-auto flex max-w-3xl flex-col items-center px-5 text-center">
        <Link href="/" className="text-[24px] font-semibold tracking-tight text-[#111110]">
          {settings.brand_name.replace('.', '')}
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#111110] align-super" />
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-[13.5px] text-[#5f5e59]">
          <a
            href={`https://wa.me/${(settings.whatsapp || '').replace(/[^\d]/g, '')}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111110]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            WhatsApp
          </a>
          <a
            href={`mailto:${settings.email}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111110]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href={`tel:${settings.phone}`}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-[#111110]"
          >
            <Phone className="h-3.5 w-3.5" />
            Call
          </a>
        </div>

        <div className="mt-5 flex items-center gap-3">
          {settings.linkedin_url && (
            <a
              href={settings.linkedin_url}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#111110] transition-colors hover:border-[#111110]"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}
          {settings.github_url && (
            <a
              href={settings.github_url}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#111110] transition-colors hover:border-[#111110]"
            >
              <Github className="h-4 w-4" />
            </a>
          )}
        </div>

        <p className="mt-6 max-w-md text-[13.5px] leading-relaxed text-[#5f5e59]">
          {settings.footer_bio}
        </p>

        <p className="mt-5 text-[12px] text-[#8e8c84]">
          {settings.copyright_text} · {settings.location}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-[12px] text-[#8e8c84]">
          <Link href="/projects" className="hover:text-[#111110]">Projects</Link>
          <Link href="/experience" className="hover:text-[#111110]">Experience</Link>
          <Link href="/blog" className="hover:text-[#111110]">Blog</Link>
          <Link href="/research" className="hover:text-[#111110]">Research</Link>
          <Link href="/admin" className="hover:text-[#111110]">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
