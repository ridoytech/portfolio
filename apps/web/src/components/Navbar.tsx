'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import type { SiteSettings } from '@/lib/types';

const NAV_ITEMS = [
  { label: 'Projects', href: '/projects' },
  { label: 'Experience', href: '/experience' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#fafaf8]/85 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-[1800px] items-center justify-between px-6 py-4 md:px-10 lg:px-16">
        {/* Left Wordmark */}
        <Link
          href="/"
          className="text-[19px] font-semibold tracking-tight text-[#111110] transition-opacity hover:opacity-75"
        >
          {settings.brand_name.replace('.', '')}
          <span className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#111110] align-super" />
        </Link>

        {/* Center Pill Navigation (Reference Mindly style) */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 rounded-full border border-[#e7e5df] bg-[#f2f1ed]/80 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== '/' && pathname?.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all ${
                  active
                    ? 'bg-white text-[#111110] shadow-xs'
                    : 'text-[#5f5e59] hover:text-[#111110]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Primary Pill CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={settings.cv_url || '/contact'}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#111110] px-5 py-2.5 text-[13.5px] font-medium text-white transition-transform hover:-translate-y-0.5 hover:bg-[#2a2a28]"
          >
            Get in touch
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e7e5df] bg-white text-[#111110] md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="border-t border-[#e7e5df] bg-[#fafaf8] px-5 pb-6 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#111110] hover:bg-[#f2f1ed]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-2.5 text-[15px] font-medium text-[#5f5e59] hover:bg-[#f2f1ed]"
            >
              Admin Panel
            </Link>
            <Link
              href={settings.cv_url || '/contact'}
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#111110] px-5 py-3 text-[14px] font-medium text-white"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
