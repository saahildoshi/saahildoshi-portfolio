import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { ProjectStats } from '@/components/layout/CaseStudy';
import { Section } from '@/components/layout/Section';

export const metadata = {
  title: 'Gears & Spears · FIRST Tech Challenge',
  description: 'How Saahil Doshi revised a flower retrieval mechanism and coached Team 14682 through BioBuzz.',
};

const notebook = '/gears-and-spears-notebook.pdf';
const practice = [
  { made: 29, attempts: 32 },
  { made: 21, attempts: 23 },
  { made: 7, attempts: 12 },
  { made: 17, attempts: 22 },
  { made: 16, attempts: 25 },
];

export default function GearsAndSpears() {
  return (
    <article>
      <header className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-12 lg:grid-cols-2 lg:py-20">
        <div>
          <Link href="/projects" className="inline-flex items-center gap-2 text-sm hover:text-accentneongreen">
            <ArrowLeft size={16} /> All projects
          </Link>
          <p className="eyebrow mt-10">FIRST Tech Challenge · Team 14682</p>
          <h1 className="my-5 text-5xl font-medium leading-none tracking-[-0.055em] text-white sm:text-7xl">Gears &amp; Spears</h1>
          <p className="text-lg leading-8 text-white/75">
            In BioBuzz, our robot had to reach inside a flower, collect balls called pollen and score them in a hive.
            I owned the flower retrieval mechanism and coached the drive team during matches.
          </p>
          <a href={notebook} className="mt-7 inline-flex items-center gap-3 bg-accentneongreen px-5 py-3 font-medium text-primary hover:bg-white">
            <FileText size={18} /> Open engineering notebook
          </a>
          <p className="mt-3 font-mono text-xs text-white/60">PDF · 206 pages · 38 MB · Aug–Dec 2026</p>
        </div>
        <Image src="/images/gears-and-spears/robot.webp" alt="Team 14682’s competition robot with the front intake facing the camera" width={1210} height={908} priority sizes="(min-width: 1024px) 50vw, 100vw" />
      </header>
      <ProjectStats items={[
        { label: 'Meet 1', value: '5th of 7 teams' },
        { label: 'Meet 2', value: '2nd of 8 teams' },
        { label: 'Meet 3', value: '3rd of 8 teams' },
      ]} />
      <Section id="retrieval" kicker="My subsystem" title="The first version twisted on entry">
        <div className="grid items-center gap-8 md:grid-cols-[1fr_2fr]">
          <figure>
            <Image src="/images/gears-and-spears/retrieval.webp" alt="A yellow pollen ball between the green sides of the field flower during retrieval" width={296} height={353} className="mx-auto" />
            <figcaption className="mt-3 text-center font-mono text-xs text-white/60">Field trial · Figure 81</figcaption>
          </figure>
          <div className="space-y-5">
            <p>
              When our robot entered the flower at the wrong angle, the contact piece twisted and its support buckled.
              A driver could correct the approach during a match. In autonomous play, the mechanism had to tolerate that error on its own.
            </p>
            <p>
              I changed the entry angle, reinforced the support and added outer wheels to the Delrin rods so the mechanism could roll against the flower.
              It cleared pollen faster in our trials, but the contact piece still twisted loose once in competition.
            </p>
            <p>
              The hardest part to secure was the drilled joint between the rod and the contact piece.
              My next revision would combine those parts into a single piece and repeat the field test.
            </p>
            <a href={`${notebook}#page=103`} className="inline-flex items-center gap-2 text-accentneongreen hover:underline">See the contact geometry on page 103 <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </Section>
      <Section id="practice" kicker="Team performance · Five practice matches" title="90 of 114 shots scored">
        <div className="grid gap-8 lg:grid-cols-2">
          <figure className="border border-white/15 bg-surface p-4 sm:p-7">
            <figcaption className="mb-6 flex justify-between gap-3 font-mono text-xs text-white/75">
              <span>Practice run</span><span>Made / attempted</span>
            </figcaption>
            {practice.map(({ made, attempts }, index) => {
              const percent = (100 * made / attempts).toFixed(1);
              return (
                <div key={index} className="my-4 grid grid-cols-[3rem_1fr_4rem_3rem] items-center gap-2 font-mono text-xs text-white">
                  <span>Run {index + 1}</span>
                  <div aria-hidden className="h-3 bg-white/10">
                    <div className="h-full bg-accentneongreen" style={{ width: percent + '%' }} />
                  </div>
                  <span className="text-right">{made} / {attempts}</span>
                  <span className="text-right">{percent}%</span>
                </div>
              );
            })}
            <a className="mt-4 inline-block text-sm text-accentneongreen hover:underline" href={`${notebook}#page=128`}>Practice log · pp. 128–129 ↗</a>
          </figure>
          <div className="space-y-4">
            <p>We made 78.9% of our shots across 35 visits to the hive. Run 3 was the outlier. The shooter stuck, and we made just 7 of 12 attempts in four visits.</p>
            <p>As match coach, I had to account for defenders blocking the direct lane. We used the floor tiles to line up diagonal approaches and released smaller batches when the lane opened briefly.</p>
            <p>Our 24 timed cycles averaged 20.69 seconds. To understand where we lost time, our next test would log each interrupted feed and count stoppages per visit.</p>
          </div>
        </div>
      </Section>
      <Section id="notebook" kicker="Oconee County High School" title="Inside the team notebook">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Image src="/images/gears-and-spears/team.webp" alt="Gears & Spears team members gathered around their competition robot" width={1143} height={857} sizes="(min-width: 768px) 50vw, 100vw" />
          <div>
            {[
              ['Team roles', 5],
              ['Retrieval trials', 123],
              ['Practice results', 128],
              ['Meet history', 137],
              ['Technical drawings', 138],
            ].map(([title, page]) => (
              <a key={page} href={`${notebook}#page=${page}`} className="flex items-center gap-4 border-b border-white/15 py-4 hover:text-accentneongreen">
                <span className="w-14 font-mono text-xs text-accentneongreen">p. {page}</span>
                {title}<ArrowUpRight className="ml-auto" size={16} />
              </a>
            ))}
          </div>
        </div>
      </Section>
    </article>
  );
}
