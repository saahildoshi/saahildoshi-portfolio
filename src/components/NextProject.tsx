import Image from 'next/image';
import Link from 'next/link';
import type { Route } from 'next';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '@/lib/projects';

export function NextProject({ href }: { href: Route }) {
  const project = PROJECTS.find((item) => item.href === href);
  if (!project) return null;
  return (
    <nav aria-label="Next project" className="border-t border-white/15 bg-[#192125]">
      <Link
        href={href}
        className="group mx-auto flex max-w-6xl items-center gap-4 px-6 py-9 sm:gap-8 sm:py-12"
      >
        <div className="relative aspect-[4/3] w-20 shrink-0 overflow-hidden sm:w-44">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(min-width:640px) 176px, 80px"
            className={
              'object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105 ' +
              (project.category === 'Leadership' ? 'object-top' : '')
            }
          />
        </div>
        <div className="min-w-0">
          <span className="text-sm text-accentneongreen">Next project</span>
          <p className="mt-1 text-balance text-xl font-medium leading-tight tracking-tight text-paper group-hover:text-accentneongreen sm:text-4xl">
            {project.title}
          </p>
        </div>
        <ArrowRight
          className="ml-auto shrink-0 text-accentneongreen motion-safe:transition-transform motion-safe:group-hover:translate-x-1"
          aria-hidden
        />
      </Link>
    </nav>
  );
}
