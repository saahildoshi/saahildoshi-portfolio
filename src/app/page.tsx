import Image from 'next/image';
import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import { AssemblyViewer } from '@/components/AssemblyViewer';
import { ProjectGallery } from '@/components/ProjectGallery';
import { Button } from '@/components/ui/button';

const outcomes = [
  ['4,274.8 ft', 'NASA Student Launch · Team apogee', '/projects/nasa-sli'],
  ['1st place', 'AIAA Region II · High school', '/projects/uga-airfoil-research'],
  ['23rd overall', 'American Rocketry Challenge · 2024', '/projects/arc'],
  ['Spaatz', 'Civil Air Patrol · Cadet Colonel', '/projects/civil-air-patrol'],
] as const;

export default function HomePage() {
  return (
    <>
      <section className="flight-hero">
        <div className="mx-auto grid min-h-[calc(100svh-72px)] max-w-7xl items-center gap-5 px-6 py-10 lg:grid-cols-[0.94fr_1.06fr]">
          <div className="relative z-10">
            <p className="eyebrow">Aerospace engineering · Class of 2027</p>
            <h1 className="my-7 text-[clamp(4.2rem,10vw,9rem)] font-medium leading-[0.86] tracking-[-0.075em] text-white">
              Saahil
              <br />
              Doshi<span className="text-accentneongreen">.</span>
            </h1>
            <p className="max-w-md text-lg leading-8 text-white/80 sm:text-xl">
              I build rocket payloads and competition robots. In the wind tunnel and on the launch pad, I test
              where my models fall short.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button asChild size="lg">
                <a href="#work" className="gap-3">
                  Explore my work <ArrowDownRight size={17} />
                </a>
              </Button>
              <a
                href="/Saahil-Doshi-Resume.pdf"
                className="inline-flex items-center gap-2 py-3 text-sm hover:text-accentneongreen"
              >
                Résumé <Download size={15} />
              </a>
            </div>
          </div>
          <AssemblyViewer kind="rocket" hero />
        </div>
      </section>
      <section aria-label="Selected outcomes" className="border-y border-white/15 bg-surface/60">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-9 lg:grid-cols-4">
          {outcomes.map(([value, label, href]) => (
            <Link href={href} key={href} className="group">
              <div className="text-2xl font-medium tracking-tight text-white group-hover:text-accentneongreen sm:text-4xl">
                {value}
              </div>
              <p className="mt-2 font-mono text-xs leading-5 text-white/65">{label}</p>
            </Link>
          ))}
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 lg:grid-cols-[1.4fr_1fr]">
        <Image
          src="/images/nasa-sli/Onsite-Setup-Photo.png"
          alt="The RANCH team preparing its red rocket in the field"
          width={1032}
          height={624}
          sizes="(min-width:1024px) 55vw,100vw"
        />
        <div>
          <p className="eyebrow">Project RANCH · Payload team lead</p>
          <h2 className="my-5 text-4xl font-medium tracking-[-0.045em] text-white sm:text-5xl">
            One nose cone, two jobs.
          </h2>
          <p className="max-w-lg text-lg leading-8 text-white/75">
            I had to make room for a 360° camera while keeping enough weight up front for stability. Our
            removable nose cone doubled as ballast. In Huntsville, the team flew within 25.2 feet of our
            4,300-foot target.
          </p>
          <Link
            href="/projects/nasa-sli"
            className="mt-6 inline-flex items-center gap-2 text-accentneongreen"
          >
            See the payload and flight data <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section id="work" className="mx-auto max-w-7xl border-t border-white/15 px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-5xl font-medium tracking-[-0.05em] text-white sm:text-6xl">Selected work</h2>
          <Link href="/projects" className="inline-flex items-center gap-2 text-accentneongreen">
            All projects <ArrowUpRight size={18} />
          </Link>
        </div>
        <ProjectGallery selected />
      </section>
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Civil Air Patrol · Squadron commander</p>
          <h2 className="my-5 text-4xl font-medium tracking-tight text-white sm:text-5xl">
            Leading 30 cadets
          </h2>
          <p className="max-w-lg text-lg leading-8 text-white/75">
            At encampment, I was responsible for 20 cadets through six days of training. Keeping us on
            schedule also meant noticing when a first-time cadet was struggling with homesickness.
          </p>
          <Link
            href="/projects/civil-air-patrol"
            className="mt-6 inline-flex items-center gap-2 text-accentneongreen"
          >
            My path to Cadet Colonel <ArrowUpRight size={17} />
          </Link>
        </div>
        <Image
          src="/images/cap/Emcee-During-Ceremony.JPEG"
          width={900}
          height={600}
          sizes="(min-width:1024px) 50vw,100vw"
          className="aspect-[3/2] w-full object-cover"
          alt="Saahil speaking at a Civil Air Patrol ceremony"
        />
      </section>
    </>
  );
}
