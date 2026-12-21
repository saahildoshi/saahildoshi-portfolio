import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';

import { Button } from '@/components/ui/button';

export const metadata = { title: 'About' };

const MILESTONES = [
  [
    '2026',
    'Gears & Spears',
    'I redesigned the flower-descorer, built the original shooter and coached Team 14682 in FIRST Tech Challenge BIOBUZZ.',
    '/projects/gears-and-spears',
  ],
  [
    '2026',
    'UGA Young Dawgs',
    'In Dr. Xianqiao Wang’s lab, I worked on generating porous structures and testing them in ANSYS.',
    '/projects/young-dawgs',
  ],
  [
    '2026',
    'Civil Air Patrol',
    'I earned the General Carl A. Spaatz Award and became a Cadet Colonel while commanding a squadron of about 30 cadets.',
    '/projects/civil-air-patrol',
  ],
  [
    '2026',
    'BEAMS',
    'I led the BEAMS mission for a modular research rocket documented in an AIAA publication. My Level 1 certification is in progress.',
    '/projects/level1',
  ],
  [
    '2025',
    'Governor’s Honors Program',
    'I joined the ERAS2 engine team. Together our four modules produced about 0.24 N of thrust.',
    '/projects/ghp-mechanical-aero',
  ],
  [
    '2025',
    'NASA Student Launch',
    'I led the ACORN payload team through our demonstration flight in Dalzell, South Carolina.',
    '/projects/nasa-sli',
  ],
  [
    '2024–26',
    'Airfoil research',
    'Our UGA research won first place in the high school category at the AIAA Region II Conference.',
    '/projects/uga-airfoil-research',
  ],
  [
    '2024',
    'American Rocketry Challenge',
    'I co-led our school team to 23rd overall at the national finals.',
    '/projects/arc',
  ],
] as const;

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-white/10 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <h1 className="text-6xl font-medium leading-none tracking-[-0.04em] text-paper sm:text-7xl">
              About me
            </h1>
            <p className="mt-7 text-lg leading-8 text-primary-foreground/80">
              I am Saahil, a senior at Oconee County High School. I split my time between our rocketry team,
              the robotics field and the Civil Air Patrol squadron at Ben Epps Airport.
            </p>
            <p className="mt-5 text-lg leading-8 text-primary-foreground/80">
              At UGA, I tested three wing designs in a wind tunnel. The simulations got the order right, but
              for one wing they predicted seven times the lift-to-drag ratio we measured. That gap became one
              of the most interesting parts of our research.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/projects">View projects</Link>
              </Button>
              <Button asChild variant="outline">
                <a href="/Saahil-Doshi-Resume.pdf" className="gap-2">
                  Résumé <Download className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
          <figure>
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/uga-airfoil/Cashton&Saahil-With-Award.jpeg"
                alt="Saahil Doshi and research partner with awards following their aerospace research presentation"
                fill
                priority
                className="object-cover"
                sizes="(min-width: 1024px) 52vw, 100vw"
              />
            </div>
            <figcaption className="mt-3 text-sm text-white/70">
              With my research partner after presenting our airfoil study.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="border-b border-white/10 bg-[#151a1c] py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <figure>
            <div className="relative aspect-[4/3]">
              <Image
                src="/images/nasa-sli/Final-Team-Photo-At-Hunstville-With-FinalPaintedRocket.png"
                alt="Project RANCH team with its final launch vehicle at NASA Student Launch"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 55vw, 100vw"
              />
            </div>
            <figcaption className="border-t border-white/10 px-5 py-4 font-mono text-xs text-primary-foreground/55">
              Project RANCH · NASA Student Launch · Huntsville
            </figcaption>
          </figure>
          <div>
            <h2 className="text-4xl font-medium leading-tight tracking-[-0.04em] text-paper">
              From payload lead to match coach
            </h2>
            <p className="mt-6 leading-7 text-white/75">
              On Project RANCH, moving a camera meant talking to the people responsible for stability,
              recovery, and assembly in the field. As payload lead, I coordinated those decisions and
              documented how the pieces fit together.
            </p>
            <p className="mt-5 leading-7 text-white/75">
              On the robotics field, I redesigned and built the flower-descorer. As drive-team coach, I helped our drivers choose an approach when defenders blocked the direct route to the hive.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pt-16 md:grid-cols-[1fr_1.5fr]">
        <h2 className="text-4xl font-medium tracking-tight">At the workbench</h2>
        <div className="space-y-5 text-lg leading-8 text-white/80">
          <p>
            I use Fusion 360 to draw parts and check the fit before printing them. For Project RANCH, I also
            had to explain those choices in our NASA design reviews.
          </p>
          <p>
            I use OpenRocket to compare flight predictions with altimeter and GPS data. At UGA, I have worked
            with XFOIL for airfoils and ANSYS for stress analysis.
          </p>
        </div>
      </section>
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-4xl font-medium tracking-tight">My work by year</h2>
          <div className="mt-8 border-t border-white/10">
            {MILESTONES.map(([year, title, detail, href]) => (
              <Link
                key={href}
                href={href}
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-4 gap-y-2 border-b border-white/15 py-6 md:grid-cols-[6rem_1fr_2fr_auto]"
              >
                <span className="text-sm tabular-nums text-accentneongreen">{year}</span>
                <h3 className="col-start-1 text-xl font-medium group-hover:text-accentneongreen md:col-start-auto">
                  {title}
                </h3>
                <p className="col-span-full leading-7 text-white/75 md:col-span-1">{detail}</p>
                <ArrowUpRight className="col-start-2 row-start-1 size-5 self-center text-accentneongreen md:col-start-auto md:row-start-auto" />
              </Link>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-sm text-accentneongreen hover:text-white"
            >
              Contact me <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/projects/civil-air-patrol"
              className="inline-flex items-center gap-2 text-sm text-primary-foreground/65 hover:text-white"
            >
              Leadership record <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
