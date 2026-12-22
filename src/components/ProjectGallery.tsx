'use client';
import { useState } from 'react';
import { categories, PROJECTS } from '@/lib/projects';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';
export function ProjectGallery({ selected = false }: { selected?: boolean }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const [compact, setCompact] = useState(false);
  const visible = selected
    ? PROJECTS.slice(1, 5)
    : PROJECTS.filter((project) => filter === 'All' || project.category === filter);
  return (
    <>
      {!selected && (
        <div className="mb-9 flex flex-wrap items-center justify-between gap-3 border-y border-white/15 py-3">
          <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-x-5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                aria-pressed={filter === category}
                className="min-h-11 border-b-2 border-transparent text-sm text-white/75 hover:text-white aria-pressed:border-accentneongreen aria-pressed:text-accentneongreen"
              >
                {category}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <span className="mr-3 text-sm text-white/70" role="status">
              {visible.length} {visible.length === 1 ? 'project' : 'projects'}
            </span>
            <button
              className="view-switch"
              aria-label="Gallery view"
              aria-pressed={!compact}
              onClick={() => setCompact(false)}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              className="view-switch"
              aria-label="List view"
              aria-pressed={compact}
              onClick={() => setCompact(true)}
            >
              <List size={21} />
            </button>
          </div>
        </div>
      )}
      {compact ? (
        <ul className="divide-y divide-white/15">
          {visible.map((project) => (
            <li key={project.href}>
              <Link
                href={project.href}
                className="group grid grid-cols-[4rem_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[7rem_1fr_auto_auto] sm:gap-7"
              >
                <Image
                  src={project.image}
                  alt=""
                  width={160}
                  height={120}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div>
                  <h2 className="text-lg font-medium group-hover:text-accentneongreen sm:text-2xl">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-sm text-white/65">{project.role}</p>
                </div>
                <span className="hidden text-sm text-white/70 sm:inline">{project.timeline}</span>
                <ArrowUpRight size={20} className="text-accentneongreen" />
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-12" aria-live="polite">
          {visible.map((project, index) => (
            <Link
              key={project.href}
              href={project.href}
              id={project.href.split('/').pop()}
              className={`group scroll-mt-24 ${visible.length === 1 || index % 4 === 0 || index % 4 === 3 ? 'md:col-span-7' : 'md:col-span-5'}`}
            >
              <div className="relative h-[clamp(15rem,30vw,27rem)] overflow-hidden bg-surface">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  sizes="(min-width:768px) 55vw,100vw"
                  priority={!selected && index < 2}
                  className={
                    project.imageClassName ??
                    'object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105'
                  }
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent px-5 pb-5 pt-16 text-sm font-medium text-white">
                  {project.result}
                </div>
              </div>
              <div className="mt-5 flex items-center justify-between gap-2">
                <span className="text-sm text-accentneongreen">{project.discipline}</span>
                <ArrowUpRight className="shrink-0 text-accentneongreen" />
              </div>
              <h2 className="mt-2 text-3xl font-medium tracking-tight text-white group-hover:text-accentneongreen">
                {project.title}
              </h2>
              <p className="mt-3 max-w-xl leading-7 text-white/70">{project.summary}</p>
              <p className="mt-4 text-sm text-white/65">
                {project.role} · {project.timeline}
              </p>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
