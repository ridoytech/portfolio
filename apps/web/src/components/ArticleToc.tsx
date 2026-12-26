'use client';

import { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  label: string;
}

export default function ArticleToc({
  title = 'In this article',
  items,
  accentColor = '#0d9488',
}: {
  title?: string;
  items: TocItem[];
  accentColor?: string;
}) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');

  useEffect(() => {
    if (!items.length) return;
    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-96px 0px -65% 0px', threshold: 0.05 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <div className="card-elevated rounded-[22px] p-6">
      <p className="text-[12.5px] font-semibold tracking-tight text-[#111110]">{title}</p>
      <nav className="mt-4 space-y-1.5 text-[13px]" aria-label={title}>
        {items.map((heading) => {
          const active = activeId === heading.id;
          return (
            <a
              key={heading.id}
              href={`#${heading.id}`}
              onClick={() => setActiveId(heading.id)}
              className={`flex items-start gap-2.5 rounded-lg px-2.5 py-1.5 leading-snug transition-colors ${
                active
                  ? 'bg-[#f6f5f1] font-medium text-[#111110]'
                  : 'text-[#66645e] hover:bg-[#fafaf8] hover:text-[#111110]'
              }`}
            >
              <span
                className="mt-[6px] h-1.5 w-1.5 shrink-0 rounded-full transition-opacity"
                style={{
                  backgroundColor: active ? accentColor : '#d5d2ca',
                  opacity: active ? 1 : 0.65,
                }}
              />
              <span>{heading.label}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
