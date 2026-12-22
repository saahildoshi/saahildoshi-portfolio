import { NextProject } from '@/components/NextProject';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectStats, TechnicalList } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'American Rocketry Challenge' };

const stats = [
  { label: 'National finals overall', value: '23rd' },
  { label: 'First finals flight', value: '11 points' },
  { label: 'My role', value: 'Co-Captain' },
];

export default function ArcProjectPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image="/images/arc/Capitol-Hill-Rocket-Team-Picture-350x260.png"
        alt="Our team with the competition rocket at the Capitol"
        badge="National finals · 2024"
        title="American Rocketry Challenge"
        subtitle="At nationals the target dropped 50 feet between rounds. We had to adjust the rocket, fly it again and bring a raw egg back intact."
      />
      <ProjectStats items={stats} />
      <Section id="rounds" title="Three targets in one season" kicker="2024 competition">
        <ol className="grid gap-px bg-white/15 sm:grid-cols-3">
          {[
            ['Qualifying', '820 ft', 'We earned a place in the national finals.'],
            ['Finals · Round 1', '850 ft', '11 points moved us into the top 24.'],
            [
              'Finals · Round 2',
              '800 ft',
              '72.52 points brought our total to 83.52, placing us 23rd overall.',
            ],
          ].map(([stage, target, result]) => (
            <li key={stage} className="bg-surface p-6">
              <p className="eyebrow">{stage}</p>
              <p className="my-4 text-3xl text-cyan-200">{target} target</p>
              {result}
            </li>
          ))}
        </ol>
      </Section>

      <Section id="overview" title="Changing altitude without rebuilding the rocket">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            As co-captain, I led the vehicle design and drew our custom parts in Fusion 360. I left room for
            adjustable ballast inside the printed nose cone so we could change the rocket’s mass between
            flights.
          </p>
          <p>
            We had a three-second window to land. Adding weight to lower the peak altitude also changed how
            fast the rocket came down under the parachute.
          </p>
        </div>
      </Section>

      <Section id="constraints" title="What we flew" kicker="Oconee County High School · Team 24-1423">
        <TechnicalList
          items={[
            { label: 'Time target', value: '43–46 seconds from launch to landing.' },
            { label: 'Launch mass', value: '605 g with the egg on board. The limit was 650 g.' },
            { label: 'Propulsion', value: 'AeroTech F32-6T motor.' },
            { label: 'Recovery', value: 'One 24 in parachute and a Kevlar shock cord.' },
            { label: 'Vehicle', value: '60 in long BT-80 airframe with a Jolly Logic AltimeterTwo.' },
          ]}
        />
        <FigureCard
          src="/images/arc/Assembled-Rocket-470x80.png"
          caption="The complete 60-inch competition vehicle with its recovery and egg-payload sections."
          wide
        />
      </Section>

      <Section id="design" title="What we adjusted between flights">
        <DecisionGrid
          items={[
            {
              title: 'Nose weight',
              detail:
                'I could change the infill when printing a nose cone and adjust the ballast once it was built. We checked the balance point after each change.',
            },
            {
              title: 'Motor and fins',
              detail:
                'The reinforced tail cone held the motor and Delrin fins in alignment. We could still get to both to repair damage after landing.',
            },
            {
              title: 'Time under canopy',
              detail:
                'We tried different parachute sizes, packing methods and shock cord arrangements to slow the landing enough to protect the egg without staying up too long.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/arc/NoseCone-230x300.png"
            caption="I left space for ballast inside the printed nose cone."
            ratio="4/3"
          />
          <FigureCard
            src="/images/arc/Engine-Bay-With-Motor.png"
            caption="The motor installed between the fins."
            ratio="4/3"
          />
        </div>
      </Section>

      <Section id="testing" title="Logging flights and repairing the rocket">
        <div className="grid gap-10 lg:grid-cols-[0.85fr,1.15fr] lg:items-start">
          <div className="space-y-5">
            <p>
              Our field was small enough that we had to retrieve the rocket from trees more than once. After
              each repair, we checked the weight, balance and fin alignment before flying again.
            </p>
            <p>
              OpenRocket gave us a starting estimate. We logged ballast, weather, altitude and time on each
              flight. Even with the same setup, the motor and the way we packed the parachute could change the
              result.
            </p>
          </div>
          <FigureCard
            src="/images/arc/Flight-Logs-650x180.png"
            caption="Flight log used to compare altitude, time, weather, and configuration changes."
            wide
          />
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/arc/Rocket-Configurations-Spreadsheet-330x230.png"
            caption="How the predicted flight changed as we varied the ballast."
          />
          <FigureCard
            src="/images/arc/Rocket-Configs-Spreadsheet2-330x230.png"
            caption="Our stability checks at different launch weights."
          />
        </div>
      </Section>

      <Section id="result" title="23rd at the national finals" kicker="2024">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-5">
            <p>
              We made the{' '}
              <a className="underline" href="https://www.rocketrychallenge.org/result/2024-finalists/">
                official qualifier list
              </a>{' '}
              as Oconee County High School. The{' '}
              <a
                className="underline"
                href="https://www.rocketrychallenge.org/news/alabama-students-crowned-national-champion-in-worlds-largest-rocketry-challenge/"
              >
                organizer’s flight recap
              </a>{' '}
              sets out the targets for each round and the 24-team cutoff for the second finals flight.
            </p>
            <p>
              Our first finals flight scored 11 points and advanced us to round two. We scored 72.52 on that
              flight for a combined 83.52 points and <strong className="text-white">23rd overall</strong> in
              the{' '}
              <a className="underline" href="https://www.rocketrychallenge.org/result/2024/">
                official finals standings
              </a>
              .
            </p>
            <p>
              The following year we used the same approach on Project RANCH, this time with a target of 4,300
              feet.
            </p>
          </div>
          <FigureCard
            src="/images/arc/Capitol-Hill-Rocket-Team-Picture-350x260.png"
            caption="Our team on Capitol Hill with the competition rocket."
            fit="cover"
          />
        </div>
      </Section>

      <Section id="airbrake" title="Adjusting drag during ascent" kicker="2026 · In development">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-start">
          <div className="space-y-5">
            <p>
              Once our 2024 rocket left the rail, we had no way to correct an overshoot. For the 2026 design,
              I am working on an airbrake that could slow the rocket down if it looks likely to fly too high.
            </p>
            <p>
              A servo moves three panels out into the airflow. They need to open together without binding,
              even as the air pushes back on them.
            </p>
          </div>
          <FigureCard
            src="/images/arc/Airbrake-Design-ARC.png"
            caption="The servo at the center drives all three panels through linked arms."
          />
        </div>
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            I still need to check how consistently the linkage moves under load. Ground tests and flight data
            will tell me how much extra drag the panels actually produce.
          </p>
        </div>
      </Section>

      <NextProject href="/projects/nasa-sli" />
    </article>
  );
}
