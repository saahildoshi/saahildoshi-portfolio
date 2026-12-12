import Link from 'next/link';
import type { ReactNode } from 'react';

import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { ChapterNav } from './ChapterNav';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export type ProjectStat = {
  label: string;
  value: string;
};

export function ProjectStats({ items }: { items: ProjectStat[] }) {
  return (
    <>
      <section aria-label="Project summary" className="border-t border-white/10 bg-surface">
        <div className="mx-auto grid max-w-6xl divide-y divide-white/10 px-6 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex items-baseline justify-between gap-4 py-3 sm:block sm:py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <p className="text-sm text-primary-foreground/70">{item.label}</p>
              <p className="text-right text-base font-medium text-paper sm:mt-1 sm:text-left sm:text-xl">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>
      <ChapterNav />
    </>
  );
}

type BriefItem = {
  label: string;
  title: string;
  detail: ReactNode;
};

export function ProjectBrief({ items }: { items: BriefItem[] }) {
  return (
    <div className="grid border-y border-white/10 lg:grid-cols-3 lg:divide-x lg:divide-white/10">
      {items.map((item) => (
        <article
          key={item.label}
          className="border-b border-white/10 py-7 last:border-b-0 lg:border-b-0 lg:px-7 lg:first:pl-0 lg:last:pr-0"
        >
          <p className="text-sm text-accentneongreen">{item.label}</p>
          <h3 className="mt-3 text-xl font-medium tracking-[-0.025em] text-white">{item.title}</h3>
          <div className="mt-3 text-base leading-7 text-primary-foreground/75">{item.detail}</div>
        </article>
      ))}
    </div>
  );
}

type Decision = {
  label?: string;
  title: string;
  detail: ReactNode;
};

export function DecisionGrid({ items, columns = 3 }: { items: Decision[]; columns?: 2 | 3 }) {
  return (
    <div className={cn('grid gap-x-10 gap-y-6', columns === 2 ? 'md:grid-cols-2' : 'lg:grid-cols-3')}>
      {items.map((item) => (
        <div key={item.title} className="border-t border-white/20 pt-5">
          <h3 className="text-xl font-medium tracking-tight text-paper">{item.title}</h3>
          {item.label && <p className="mt-1 text-sm text-accentneongreen">{item.label}</p>}
          <div className="mt-3 leading-7">{item.detail}</div>
        </div>
      ))}
    </div>
  );
}

export function TechnicalList({ items }: { items: Array<{ label: string; value: ReactNode }> }) {
  return (
    <dl className="divide-y divide-white/10 border-y border-white/10">
      {items.map((item) => (
        <div key={item.label} className="grid gap-2 py-4 sm:grid-cols-[12rem,1fr] sm:gap-8">
          <dt className="font-medium text-paper">{item.label}</dt>
          <dd className="leading-7 text-primary-foreground/80">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <aside className="self-start border-t border-accentneongreen pt-5 text-balance text-xl leading-8 tracking-[-0.02em] text-paper sm:text-2xl sm:leading-9">
      {children}
    </aside>
  );
}

export function ProjectActions({
  primary,
  secondary,
}: {
  primary?: { href: string; label: string; external?: boolean };
  secondary?: { href: string; label: string; external?: boolean };
}) {
  return (
    <div className="flex flex-wrap gap-3 border-t border-white/10 pt-8">
      {primary ? (
        <Button asChild size="lg" className="rounded-full">
          <a
            href={primary.href}
            target={primary.external ? '_blank' : undefined}
            rel={primary.external ? 'noreferrer' : undefined}
          >
            {primary.label} <ArrowUpRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      ) : null}
      {secondary ? (
        <Button asChild size="lg" variant="outline" className="rounded-full">
          <a
            href={secondary.href}
            target={secondary.external ? '_blank' : undefined}
            rel={secondary.external ? 'noreferrer' : undefined}
          >
            {secondary.label} <ArrowUpRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      ) : null}
      <Link
        href="/projects"
        className="inline-flex min-h-11 items-center rounded-full px-5 text-sm font-medium text-primary-foreground/65 hover:text-white"
      >
        <ArrowLeft className="mr-2 h-4 w-4" /> All projects
      </Link>
    </div>
  );
}
