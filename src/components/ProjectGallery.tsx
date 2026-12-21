'use client';

import { useState } from 'react';
import type { Route } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react';

const categories = ['All', 'Rocketry', 'Robotics', 'Research', 'Leadership'] as const;
type Category = Exclude<(typeof categories)[number], 'All'>;

type Project = {
  category: Category;
  title: string;
  href: Route;
  summary: string;
  timeline: string;
  discipline: string;
  role: string;
  result: string;
  image: string;
  imageClassName?: string;
};

const PROJECTS: Project[] = [
  {
    category: 'Rocketry',
    title: 'Project RANCH',
    href: '/projects/nasa-sli',
    summary:
      'I led the NASA Student Launch payload team. Our removable nose cone held a 360° camera and doubled as ballast.',
    timeline: '2024 - 2025',
    discipline: 'Launch systems',
    role: 'Payload Team Lead',
    result: 'Demonstration flight · Dalzell, SC',
    image: '/images/nasa-sli/Onsite-Setup-Photo.png',
  },
  {
    category: 'Robotics',
    title: 'Gears & Spears',
    href: '/projects/gears-and-spears',
    summary:
      'I redesigned the flower-descorer for Team 14682. It cleared all four pollen balls in 19 of 20 trials, with no further twisting or buckling observed.',
    timeline: 'BIOBUZZ 2026–2027',
    discipline: 'Competition robotics',
    role: 'Flower-descorer · Shooter · Drive-team coach',
    result: '95% observed retrieval success',
    image: '/images/gears-and-spears/01-robot-overview.webp',
  },
  {
    category: 'Research',
    title: 'Inside a porous material',
    href: '/projects/young-dawgs',
    summary:
      'I rebuilt a failed mesh while preserving all 412 pores, then verified a single loading point in ANSYS.',
    timeline: '2026 - present',
    discipline: 'Computational mechanics',
    role: 'Research intern',
    result: '0.005% compression',
    image: '/images/young-dawgs/ansys-displacement.png',
    imageClassName: 'object-contain pb-14 pt-3 px-3 brightness-90',
  },
  {
    category: 'Research',
    title: 'Airfoils in the wind tunnel',
    href: '/projects/uga-airfoil-research',
    summary:
      'The tunnel and the model ranked three wings in the same order. For one wing, the predicted lift-to-drag ratio was seven times the measured value.',
    timeline: 'Summer 2024',
    discipline: 'Aerodynamics research',
    role: 'Research intern',
    result: 'AIAA Region II · 1st in high school',
    image: '/images/uga-airfoil/Cashton&Saahil-Presenting.jpeg',
  },
  {
    category: 'Rocketry',
    title: 'American Rocketry Challenge',
    href: '/projects/arc',
    summary:
      'We had to bring a raw egg back intact. At nationals, the target altitude changed between rounds.',
    timeline: '2023 - 2024',
    discipline: 'Flight optimization',
    role: 'Co-Captain',
    result: '23rd overall at the 2024 national finals',
    image: '/images/arc/Capitol-Hill-Rocket-Team-Picture-350x260.png',
  },
  {
    category: 'Research',
    title: 'ERAS2 Ionic-Wind Aircraft',
    href: '/projects/eras2',
    summary:
      'When a mount broke, I documented the failure and helped redesign how the engine attached to the wing.',
    timeline: '2025',
    discipline: 'Experimental propulsion',
    role: 'Engine subteam',
    result: '24 gf total thrust',
    image: '/images/eras2/Full-Team-Photo-With-Plane.PNG',
  },
  {
    category: 'Leadership',
    title: 'Civil Air Patrol',
    href: '/projects/civil-air-patrol',
    summary:
      'I plan weekly training with our cadet staff and lead a squadron of about 30 cadets at Ben Epps Airport.',
    timeline: 'Ongoing',
    discipline: 'Leadership',
    role: 'Cadet Colonel · Commander',
    result: 'Spaatz Award',
    image: '/images/cap/Saahil-CAP-Cadet-Colonel.jpeg',
    imageClassName: 'object-cover object-top transition duration-700 group-hover:scale-[1.02]',
  },
  {
    category: 'Rocketry',
    title: 'BEAMS Research Rocket',
    href: '/projects/level1',
    summary:
      'Our team designed a modular rocket to carry 132 germinated bean samples. My role was to lead the BEAMS mission.',
    timeline: 'Ongoing',
    discipline: 'Research rocketry',
    role: 'BEAMS mission lead',
    result: 'NAR Level 1 in progress',
    image: '/images/level1/IMG_6786.jpeg',
  },
  {
    category: 'Leadership',
    title: 'Governor’s Honors Program',
    href: '/projects/ghp-mechanical-aero',
    summary:
      'I spent four weeks studying mechanical and aerospace engineering and working on the ERAS2 engine team.',
    timeline: '2025',
    discipline: 'Advanced study',
    role: 'Engineering scholar',
    result: '~260 residential hours',
    image: '/images/ghp/Full-GHP-Engineering(Including-Other-Concentrations).jpeg',
  },
];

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
                    'object-cover motion-safe:transition-transform motion-safe:duration-700 group-hover:scale-105'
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
