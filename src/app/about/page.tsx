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
    'I work with Dr. Xianqiao Wang’s lab at UGA on models of porous materials in ANSYS.',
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
    'I led the sample layout for the BEAMS research rocket. We published the design in an AIAA paper.',
    '/projects/level1',
  ],
  [
    '2025',
    'Governor’s Honors Program',
    'I worked on the engine for ERAS2, an airplane powered by ionic wind.',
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
    'I was co-captain of Oconee County High School’s team when we placed 23rd at the national finals.',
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
              I am Saahil Doshi, a senior at Oconee County High School in Georgia. Most Tuesdays, you can find
              me at Ben Epps Airport with my Civil Air Patrol squadron.
            </p>
            <p className="mt-5 text-lg leading-8 text-primary-foreground/80">
              I spent a summer at UGA testing wings in a wind tunnel. One wing gave us a lift-to-drag ratio of
              3.17. The model predicted 22.48. How could it pick the best wing and still be off by that much?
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
              With Cashton after we presented our wing study at the AIAA Region II Student Conference.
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
            <figcaption className="mt-3 text-sm text-white/70">
              Our NASA Student Launch team in Huntsville. We flew the payload demonstration in Dalzell, South
              Carolina.
            </figcaption>
          </figure>
          <div>
            <h2 className="text-4xl font-medium leading-tight tracking-[-0.04em] text-paper">
              At the launch pad and on the field
            </h2>
            <p className="mt-6 leading-7 text-white/75">
              As payload lead on Project RANCH, I led the work on the camera mount. If I moved the camera, the
              team needed to know how that changed the balance of the whole rocket.
            </p>
            <p className="mt-5 leading-7 text-white/75">
              As a robotics coach, I have seconds to help our drivers choose a shot. If another robot blocks
              the lane, we use the lines between floor tiles to find a new angle.
            </p>
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-6xl gap-6 px-6 pt-16 md:grid-cols-[1fr_1.5fr]">
        <h2 className="text-4xl font-medium tracking-tight">At the workbench</h2>
        <div className="space-y-5 text-lg leading-8 text-white/80">
          <p>
            I draw parts in Fusion 360, then print them to see how they fit. On the robot, the fit that
            mattered most was where a printed part met a pair of Delrin arms. When the part twisted, it caught
            on the base of a scoring fixture called a flower.
          </p>
          <p>
            For a rocket, I start with an OpenRocket prediction. After the flight, I compare it with the
            altimeter trace and GPS data. At UGA I use XFOIL to study airfoils and ANSYS to model stress in
            porous materials.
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
              Civil Air Patrol <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
