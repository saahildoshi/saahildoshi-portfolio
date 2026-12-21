import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export type SectionProps = {
  id?: string;
  title: string;
  kicker?: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function Section({ id, title, kicker, children, className, contentClassName }: SectionProps) {
  return (
    <section id={id} className={cn('study-section border-t border-white/10 py-12 md:py-16', className)}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
          <h2 className="max-w-3xl text-balance text-3xl font-medium tracking-[-0.035em] text-paper md:text-[2.65rem] md:leading-[1.08]">
            {title}
          </h2>
          {kicker && <p className="text-sm text-accentneongreen">{kicker}</p>}
        </div>
        <div
          className={cn('mt-8 space-y-7 text-base leading-7 text-primary-foreground/80', contentClassName)}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
