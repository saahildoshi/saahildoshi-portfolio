import { NextProject } from '@/components/NextProject';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectActions, ProjectStats, PullQuote } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'Civil Air Patrol' };

const stats = [
  { label: 'Current grade', value: 'Cadet Colonel' },
  { label: 'Award', value: 'General Carl A. Spaatz' },
  { label: 'Squadron', value: 'About 30 cadets' },
];

export default function CivilAirPatrolPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image="/images/cap/Emcee-During-Ceremony.JPEG"
        alt="Saahil at the microphone during a Civil Air Patrol ceremony"
        badge="Cadet Colonel · Squadron Commander"
        title="Civil Air Patrol"
        subtitle="On Tuesday nights at Ben Epps Airport, I have three hours with about 30 cadets. As cadet commander, I decide when a younger cadet is ready to teach a lesson."
      />
      <ProjectStats items={stats} />
      <Section id="progression" title="From flight sergeant to cadet commander">
        <ol className="space-y-5 border-l border-accentneongreen pl-6">
          <li>
            <a href="#field-leadership" className="text-white underline">
              Encampment
            </a>{' '}
            · I led 20 cadets through six days of training as Hotel Flight Sergeant.
          </li>
          <li>
            <a href="#spaatz" className="text-white underline">
              Ira C. Eaker Award
            </a>{' '}
            · Completing Phase IV made me eligible for the Spaatz examination.
          </li>
          <li>
            <a href="#operations" className="text-white underline">
              Squadron command
            </a>{' '}
            · I plan Tuesday meetings with our cadet staff and coordinate with the adult members of the
            squadron.
          </li>
        </ol>
      </Section>

      <Section id="command" title="Who leads the next meeting?">
        <div className="grid gap-10 pt-4 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-5">
            <p>
              Before Tuesday, I meet with our cadet staff to decide what each group needs to practice. We
              choose an instructor, check what equipment they need and work out the schedule with our senior
              members.
            </p>
            <p>
              When a cadet takes the lead, I watch how they explain the task and how the rest of the group
              responds. Afterwards, we pick one or two things to change for next time.
            </p>
          </div>
          <PullQuote>
            I want a younger cadet to be able to run the meeting without looking over at me for every
            decision.
          </PullQuote>
        </div>
      </Section>

      <Section id="spaatz" title="Earning the Spaatz Award" kicker="Cadet Colonel · 2026">
        <div className="grid gap-10 lg:grid-cols-[0.78fr,1.22fr] lg:items-start">
          <FigureCard
            src="/images/cap/Saahil-CAP-Cadet-Colonel.jpeg"
            caption="After earning the Spaatz Award in 2026."
            portrait
            fit="cover"
            position="object-top"
          />
          <div className="space-y-6">
            <div className="space-y-5">
              <p>
                I earned the General Carl A. Spaatz Award in 2026 and was promoted to Cadet Colonel. It is the
                highest award in Civil Air Patrol’s cadet program.
              </p>
              <p>
                I had to pass exams on aerospace and all four volumes of <em>Learn to Lead</em>, complete a
                fitness test and write a timed essay defending a position on an ethical question.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-10 grid gap-10 lg:grid-cols-[1.08fr,0.92fr] lg:items-center">
          <div className="space-y-5">
            <p>
              The Ira C. Eaker Award marked the end of Phase IV and made me eligible to sit for the Spaatz
              exam. By the time I became a Cadet Colonel, I had been through 21 promotions.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <FigureCard
              src="/images/cap/CAP-Awards-Ceremony-Podium.jpeg"
              caption="Speaking at the Civil Air Patrol Georgia Wing Conference."
              portrait
              fit="cover"
              position="object-right"
            />
            <FigureCard
              src="/images/cap/Ira-Eaker-Award-Presentation.jpeg"
              caption="Receiving the Ira C. Eaker Award."
              fit="cover"
            />
          </div>
        </div>
      </Section>

      <Section id="operations" title="Teaching a mixed group" kicker="Tuesday meetings">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            More than 50 cadets have come through our unit in three years. A first-time cadet and a cadet
            preparing for a promotion can be in the same room, doing the same drill, with very different
            things to learn.
          </p>
          <p>
            We use model rockets to teach aerodynamics and team exercises to practice giving instructions. A
            cadet who has already done the activity can take a turn explaining it. Promotion boards give me
            time to talk with each cadet about what comes next.
          </p>
        </div>
      </Section>

      <Section id="field-leadership" title="Six days with Hotel Flight" kicker="Encampment">
        <div className="grid gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <p>
              As Hotel Flight Sergeant, I was responsible for 20 cadets through six days of formations,
              inspections, drill and physical training. I had to know where everyone was and get the flight to
              each activity on time.
            </p>
            <p>
              For some cadets, it was their first time away from home. Part of my job was noticing who was
              homesick and making time to talk, even on a full schedule.
            </p>
          </div>
          <div className="space-y-6">
            <FigureCard
              src="/images/cap/Full-RCLS-Photo.JPG"
              caption="Our Regional Cadet Leadership School class at Maxwell Air Force Base."
              fit="cover"
            />
            <FigureCard
              src="/images/cap/RCLS-Photo-ABUS-CAP-Plane.JPG"
              caption="With a Civil Air Patrol aircraft at Air University."
              fit="cover"
            />
          </div>
        </div>
      </Section>

      <Section id="service" title="Outside the squadron">
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/cap/Color-Guard-Photo.JPEG"
            caption="Leading the squadron Color Guard during a Wreaths Across America ceremony."
            fit="cover"
          />
          <FigureCard
            src="/images/cap/Wreath-Ceremony.JPEG"
            caption="Community participants and service organizations at the Winterville wreath-laying ceremony."
            fit="cover"
          />
        </div>
        <DecisionGrid
          columns={2}
          items={[
            {
              title: 'Wreaths Across America',
              detail:
                'I led the ceremony and Color Guard in Winterville for veterans, families and community groups.',
            },
            {
              title: 'A view from the tower',
              detail:
                'I organized a tour of an air traffic control tower so cadets could see the other side of a radio call. We also tried indoor skydiving to feel how moving air supports a body.',
            },
            {
              title: 'Hike and ruck march',
              detail: 'I helped plan safety checks and a pace the group could keep together.',
            },
            {
              title: 'Regional Cadet Leadership School',
              detail: 'At Maxwell Air Force Base, I studied how to teach a class and manage a cadet staff.',
            },
          ]}
        />
      </Section>

      <Section id="impact" title="The same decision on the robotics team">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            As drive-team coach, I can see a defender close off a lane while our drivers are lining up a shot.
            I can point out another angle, but the drivers have to make the turn. That division of
            responsibility feels familiar from Tuesday nights.
          </p>
        </div>
        <ProjectActions
          primary={{
            href: 'https://www.gocivilairpatrol.com/programs/cadets/stripes-to-diamonds/spaatz-award',
            label: 'View the Spaatz Award standard',
            external: true,
          }}
          secondary={{ href: '/contact', label: 'Contact me' }}
        />
      </Section>

      <NextProject href="/projects/gears-and-spears" />
    </article>
  );
}
