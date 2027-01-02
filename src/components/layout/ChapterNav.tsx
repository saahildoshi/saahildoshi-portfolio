'use client';

import Link from 'next/link';
import { List, ChevronDown, ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

type Chapter = { id: string; title: string };

export function ChapterNav() {
  const nav = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const root = nav.current?.closest('article');
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>('section[id]'));
    setChapters(
      sections.map((section) => ({
        id: section.id,
        title: section.querySelector('h2')?.textContent || section.id,
      })),
    );
    // Cache document positions. Scrolling only needs a lookup, even in long reports.
    let starts: number[] = [];
    let end = 0;
    let active = '';
    function sync() {
      const y = window.scrollY;
      let index = sections.length - 1;
      if (y < end) while (index >= 0 && starts[index] > y + 164) index--;
      const id = sections[index]?.id || '';
      if (id !== active) {
        active = id;
        setCurrent(id);
      }
    }
    function measure() {
      const y = window.scrollY;
      starts = sections.map((section) => section.getBoundingClientRect().top + y);
      end = document.documentElement.scrollHeight - window.innerHeight - 2;
      sync();
    }
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(root);
    sections.forEach((section) => observer.observe(section));
    function outside(event: Event) {
      if (menu.current && !menu.current.contains(event.target as Node)) menu.current.open = false;
    }
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', sync, { passive: true });
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', sync);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, []);
  const position = chapters.findIndex(({ id }) => id === current);
  return (
    <nav
      ref={nav}
      aria-label="Project sections"
      className="project-nav sticky top-[73px] z-30 border-y border-white/15 bg-[#141b1e]"
    >
      <div className="relative mx-auto flex h-12 max-w-6xl items-center gap-3 px-6 text-sm sm:gap-6">
        <details
          ref={menu}
          onToggle={() => {
            if (
              menu.current?.open &&
              nav.current &&
              nav.current.getBoundingClientRect().top > window.innerHeight * 0.4
            ) {
              nav.current.scrollIntoView({ block: 'start' });
            }
          }}
          className="group shrink-0"
          onKeyDown={(event) => {
            if (event.key === 'Escape' && menu.current) {
              menu.current.open = false;
              menu.current.querySelector('summary')?.focus();
            }
          }}
        >
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 text-accentneongreen [&::-webkit-details-marker]:hidden">
            <List size={17} />
            On this page
            <ChevronDown size={16} className="group-open:rotate-180" />
          </summary>
          <div className="absolute left-0 top-full max-h-[60svh] w-full overflow-y-auto border border-line bg-surface p-2 shadow-xl md:left-6 md:max-w-md">
            {chapters.map(({ id, title }, i) => (
              <a
                key={id}
                href={'#' + id}
                aria-current={current === id ? 'location' : undefined}
                className="flex items-baseline gap-4 px-4 py-3 hover:bg-white/5 aria-[current]:text-accentneongreen"
                onClick={() => {
                  if (menu.current) menu.current.open = false;
                }}
              >
                <span aria-hidden="true" className="font-mono text-xs opacity-75">
                  {String(i + 1).padStart(2, '0')}
                </span>
                {title}
              </a>
            ))}
          </div>
        </details>
        {position >= 0 && (
          <span className="flex min-w-0 items-center gap-4 text-white/75">
            <span
              className="whitespace-nowrap font-mono text-xs tabular-nums"
              aria-label={`Section ${position + 1} of ${chapters.length}`}
            >
              {position + 1} / {chapters.length}
            </span>
            <span className="hidden truncate sm:block">{chapters[position].title}</span>
          </span>
        )}
        <Link
          href="#top"
          className="ml-auto inline-flex min-h-11 shrink-0 items-center gap-2 text-white/75 hover:text-white"
        >
          Top <ArrowUp size={15} />
        </Link>
      </div>
    </nav>
  );
}
