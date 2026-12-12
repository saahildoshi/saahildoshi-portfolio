import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#0c1012]">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-6 py-10">
        <Link href="/" className="text-lg font-medium hover:text-accentneongreen">
          Saahil Doshi
        </Link>
        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-4 text-sm text-white/75 [&_a:hover]:text-accentneongreen"
        >
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <a href="/Saahil-Doshi-Resume.pdf" className="inline-flex items-center gap-1">
            Résumé <ArrowUpRight size={15} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
