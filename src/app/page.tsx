import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { AssemblyViewer } from '@/components/AssemblyViewer';
import { ProjectGallery } from '@/components/ProjectGallery';

export default function HomePage() {
  return (
    <>
      <section className="flight-hero" aria-labelledby="name">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flight-intro">
            <h1 id="name">Saahil Doshi</h1>
            <p>
              <span className="block text-2xl font-medium tracking-tight text-paper">
                Aerospace &amp; robotics
              </span>
              <Link href="/about">
                Oconee County High School <span className="whitespace-nowrap">· Class of 2027</span>
              </Link>
            </p>
          </div>
          <AssemblyViewer kind="rocket" hero />
          <div className="flight-links">
            <Link href="/projects/nasa-sli" className="group inline-flex items-center gap-3">
              <span className="text-xl font-medium group-hover:text-accentneongreen sm:text-2xl">
                Project RANCH
              </span>
              <ArrowUpRight className="text-accentneongreen" size={21} />
              <span className="hidden text-sm text-white/65 sm:inline">NASA Student Launch</span>
            </Link>
            <a
              href="#work"
              className="inline-flex items-center gap-2 py-3 text-sm hover:text-accentneongreen"
            >
              More work <ArrowDown size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="field-story">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-[1.55fr_1fr] lg:gap-16">
          <figure>
            <Image
              src="/images/nasa-sli/Onsite-Setup-Photo.png"
              alt="The team checking the red RANCH rocket together at a field table"
              width={1032}
              height={624}
              sizes="(min-width:1024px) 58vw,100vw"
              className="w-full"
            />
            <figcaption className="mt-3 text-sm">Our team getting Project RANCH ready to fly.</figcaption>
          </figure>
          <div>
            <h2 className="text-4xl font-medium leading-none tracking-[-0.04em] sm:text-5xl">
              The nose cone was also our ballast
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-8">
              I had to fit the camera up front, right where we needed extra weight to keep the rocket stable.
              We could change how much plastic went inside the printed nose cone without changing its shape.
            </p>
            <p className="mt-4 max-w-lg text-lg leading-8">
              On our demonstration flight in Dalzell, South Carolina, the team came within 26 feet of our
              4,300-foot target.
            </p>
            <Link
              href="/projects/nasa-sli#outcome"
              className="mt-6 inline-flex items-center gap-2 font-medium underline underline-offset-4"
            >
              Read the flight data <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
      <section id="work" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <h2 className="text-5xl font-medium tracking-[-0.04em] sm:text-6xl">More work</h2>
          <Link href="/projects" className="inline-flex items-center gap-2 text-accentneongreen">
            All projects <ArrowUpRight size={18} />
          </Link>
        </div>
        <ProjectGallery selected />
      </section>
      <section className="mx-auto grid max-w-7xl items-center gap-10 border-t border-white/15 px-6 py-16 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">Leading 30 cadets</h2>
          <p className="mt-5 max-w-lg text-lg leading-8 text-white/75">
            I command a Civil Air Patrol squadron of 30 cadets. At encampment, I was responsible for 20 cadets
            through six days of training. Keeping us on schedule also meant noticing when a first-time cadet
            was struggling with homesickness.
          </p>
          <Link
            href="/projects/civil-air-patrol"
            className="mt-6 inline-flex items-center gap-2 text-accentneongreen"
          >
            My path to the Spaatz Award <ArrowUpRight size={17} />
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
