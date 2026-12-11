'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';

const slides = [
  {
    title: 'Gears & Spears',
    detail: 'FIRST Tech Challenge · Team 14682',
    href: '/projects/gears-and-spears',
    image: '/images/gears-and-spears/robot.webp',
    alt: 'The BioBuzz robot with a yellow top panel and front intake on field tiles',
  },
  {
    title: 'Project RANCH',
    detail: 'NASA Student Launch · Payload lead',
    href: '/projects/nasa-sli',
    image: '/images/nasa-sli/Final-Team-Photo-At-Hunstville-With-FinalPaintedRocket.png',
    alt: 'The launch team with Project RANCH in Huntsville',
  },
  {
    title: 'Airfoils in the wind tunnel',
    detail: 'UGA · AIAA Region II',
    href: '/projects/uga-airfoil-research',
    image: '/images/uga-airfoil/Cashton&Saahil-Presenting.jpeg',
    alt: 'Saahil and Cashton presenting their airfoil research',
  },
  {
    title: 'Microstructure mechanics',
    detail: 'UGA Young Dawgs · ANSYS',
    href: '/projects/young-dawgs',
    image: '/images/young-dawgs/ansys-stress.png',
    alt: 'Normal and equivalent stress fields in the porous specimen',
  },
] as const;

export function ProjectGallery() {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  return (
    <section aria-label="Project gallery" className="border border-white/15 bg-surface">
      <div aria-live="polite" aria-atomic="true">
        <Link href={slide.href} className="group block">
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="(min-width: 1024px) 48vw, 100vw"
              className={slide.href === '/projects/young-dawgs' ? 'bg-white object-contain' : 'object-cover motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-[1.03]'}
            />
          </div>
          <div className="flex items-center justify-between gap-3 p-5">
            <div>
              <p className="eyebrow">{slide.detail}</p>
              <p className="mt-1 text-xl font-medium tracking-tight text-white">{slide.title}</p>
            </div>
            <ArrowUpRight aria-hidden className="shrink-0 text-accentneongreen" />
          </div>
        </Link>
      </div>
      <div className="flex items-center gap-3 border-t border-white/10 px-4 py-2">
        <div className="flex flex-1 gap-1">
          {slides.map((item, position) => (
            <button
              key={item.href}
              aria-label={`Show ${item.title}`}
              aria-pressed={position === index}
              onClick={() => setIndex(position)}
              className="group flex h-11 flex-1 items-center"
            >
              <span className="h-1 w-full bg-white/20 group-hover:bg-white/50 group-aria-pressed:bg-accentneongreen" />
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-white/75">{index + 1} / {slides.length}</span>
        {[-1, 1].map((step) => (
          <button
            key={step}
            aria-label={step === 1 ? 'Next project' : 'Previous project'}
            onClick={() => setIndex((current) => (current + step + slides.length) % slides.length)}
            className="grid h-11 w-11 place-items-center border border-white/15 hover:border-accentneongreen hover:text-accentneongreen"
          >
            {step === 1 ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
          </button>
        ))}
      </div>
    </section>
  );
}
