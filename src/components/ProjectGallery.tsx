'use client';

import { useState } from 'react';
import type { Route } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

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
      'I led the payload team for NASA Student Launch. Our camera mount shared space with the ballast that helped set the flight altitude.',
    timeline: '2024 - 2025',
    discipline: 'Launch systems',
    role: 'Payload Team Lead',
    result: '4,274.8 ft final apogee',
    image: '/images/nasa-sli/Final-Team-Photo-At-Hunstville-With-FinalPaintedRocket.png',
  },
  {
    category: 'Robotics',
    title: 'Gears & Spears',
    href: '/projects/gears-and-spears',
    summary:
      'I redesigned the flower retrieval mechanism on our BioBuzz robot and coached Team 14682 through three meets. The notebook follows the build from early sketches to field trials.',
    timeline: 'Aug – Dec 2026',
    discipline: 'Competition robotics',
    role: 'Flower retrieval · Match coach',
    result: '2nd of 8 at Meet 2',
    image: '/images/gears-and-spears/robot.webp',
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
    result: 'Accepted 0.005% checkpoint',
    image: '/images/young-dawgs/ansys-displacement.png',
    imageClassName: 'object-cover transition duration-700 group-hover:scale-[1.02]',
  },
  {
    category: 'Research',
    title: 'Bio-Inspired & AI Airfoil Research',
    href: '/projects/uga-airfoil-research',
    summary:
      'The tunnel and the model ranked three wings in the same order. For one wing, the predicted lift-to-drag ratio was seven times the measured value.',
    timeline: 'Summer 2024',
    discipline: 'Aerodynamics research',
    role: 'Research intern',
    result: 'AIAA Region II first place',
    image: '/images/uga-airfoil/Cashton&Saahil-Presenting.jpeg',
  },
  {
    category: 'Rocketry',
    title: 'American Rocketry Challenge',
    href: '/projects/arc',
    summary:
      'A competition launch vehicle optimized for a constrained altitude and flight-time mission through repeated simulation, fabrication, and flight testing.',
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
      'A four-week residential engineering program developing an integrated electrohydrodynamic propulsion and airframe system.',
    timeline: '2025',
    discipline: 'Experimental propulsion',
    role: 'Engine subteam',
    result: '24 g total thrust',
    image: '/images/eras2/Full-Team-Photo-With-Plane.PNG',
  },
  {
    category: 'Leadership',
    title: 'Civil Air Patrol',
    href: '/projects/civil-air-patrol',
    summary:
      'Squadron command, aerospace education, mentorship, and weekly operational planning for a cadet organization at Ben Epps Airport.',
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
      'A modular high-power research vehicle carrying a biological payload of 132 germinated bean samples, developed within an AIAA-published fleet architecture.',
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
      'A four-week residential program combining calculus-based physics, thermodynamics, signal processing, and sustained applied engineering work.',
    timeline: '2025',
    discipline: 'Advanced study',
    role: 'Engineering scholar',
    result: '~260 residential hours',
    image: '/images/ghp/Full-GHP-Engineering(Including-Other-Concentrations).jpeg',
  },
];

export function ProjectGallery({ selected = false }: { selected?: boolean }) {
  const [filter, setFilter] = useState<(typeof categories)[number]>('All');
  const visible = selected
    ? PROJECTS.slice(0, 4)
    : PROJECTS.filter((project) => filter === 'All' || project.category === filter);
  return (
    <>
      {!selected && (
        <div role="group" aria-label="Filter projects" className="mb-9 flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className="border border-white/20 px-4 py-3 text-sm transition hover:border-accentneongreen aria-pressed:border-accentneongreen aria-pressed:bg-accentneongreen aria-pressed:text-primary"
            >
              {category}
            </button>
          ))}
        </div>
      )}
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
              <span className="eyebrow">{project.discipline}</span>
              <ArrowUpRight className="shrink-0 text-accentneongreen" />
            </div>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-white group-hover:text-accentneongreen">
              {project.title}
            </h2>
            <p className="mt-3 max-w-xl leading-7 text-white/70">{project.summary}</p>
            <p className="mt-4 font-mono text-xs text-white/65">
              {project.role} · {project.timeline}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}
