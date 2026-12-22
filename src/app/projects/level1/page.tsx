import { NextProject } from '@/components/NextProject';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectActions, ProjectStats, TechnicalList } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'BEAMS research rocket' };

const stats = [
  { label: 'Simulated apogee', value: '2,687 ft' },
  { label: 'Stability margin', value: '1.95 calibers' },
  { label: 'Certification', value: 'NAR Level 1 · in progress' },
];

export default function LevelOneFleetPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image="/images/level1/IMG_6786.jpeg"
        alt="The research team with its project hardware"
        badge="Oconee County Rocketry Association · BEAMS"
        title="BEAMS research rocket"
        subtitle="I led the BEAMS mission design. I had to fit 132 germinated beans into a rocket designed to carry several different experiments, one flight at a time."
      />
      <ProjectStats items={stats} />
      <Section id="overview" title="A wider bay on a shared booster">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            Our rocketry team wanted to fly several experiments with the same booster and avionics. The BEAMS
            payload needed more space than several of the others, so I worked on the transition between two
            body diameters.
          </p>
          <p>
            I used OpenRocket to check where the rocket would balance with the wider bay and all the samples
            on board.
          </p>
        </div>
      </Section>

      <Section id="architecture" title="How the sections fit together">
        <DecisionGrid
          items={[
            {
              title: 'Short sections',
              detail:
                'We split the airframe into roughly 10-inch lengths that fit our printers. If one section broke, we could reprint just that piece.',
            },
            {
              title: 'Threaded joints',
              detail:
                'Each payload had to screw onto the same base, stay aligned on the way up and hold together when the parachute opened.',
            },
            {
              title: 'Replaceable parts',
              detail:
                'We used ABS for the printed body sections to keep costs down. We chose G12 fiberglass for the fins because they take the impact on landing.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/level1/Fig-1.png"
            caption="The rocket assembled and separated into printable sections."
          />
          <FigureCard
            src="/images/level1/Fig-2.png"
            caption="A close look at the threads between sections."
          />
        </div>
      </Section>

      <Section id="beams" title="Keeping the samples in place" kicker="BEAMS mission lead">
        <div className="grid gap-10 lg:grid-cols-[1.05fr,0.95fr] lg:items-start">
          <div className="space-y-5">
            <p>
              I laid out the samples in layers inside the payload bay. They need to stay in position through
              acceleration, vibration, parachute deployment and landing.
            </p>
            <p>
              The wider bay gave me space for the layers. The transition below it brought the body back to the
              diameter of the shared airframe.
            </p>
          </div>
          <FigureCard src="/images/level1/BEAMS-Payload-CAD.png" caption="My layout for the 132 samples." />
        </div>
        <FigureCard
          src="/images/level1/Fig-4.png"
          caption="The transition between the sample bay and the rest of the rocket."
          wide
        />
      </Section>

      <Section id="analysis" title="Where the rocket balances" kicker="OpenRocket simulation">
        <TechnicalList
          items={[
            { label: 'Length', value: '51.378 in with the BEAMS payload installed.' },
            { label: 'Center of gravity', value: '27.096 in from the reference datum.' },
            { label: 'Center of pressure', value: '34.117 in from the reference datum.' },
            {
              label: 'Stability',
              value:
                'The center of gravity sits 7.021 in ahead of the center of pressure. That is 1.95 calibers, or 13.7% of the rocket’s length.',
            },
            { label: 'Predicted apogee', value: '2,687 ft.' },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/level1/Fig-6.png"
            caption="OpenRocket model and simulated flight configuration."
          />
          <FigureCard
            src="/images/level1/Fig-7.png"
            caption="Comparison of mission configurations supported by the platform."
          />
        </div>
      </Section>

      <Section id="certification" title="Before my certification flight" kicker="NAR Level 1 · In progress">
        <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-5">
            <p>
              Our AIAA paper describes the design. I still need to fly the rocket on an H- or I-class motor,
              deploy the recovery system and bring it back intact for certification.
            </p>
            <p>
              Before I fly, I will measure the balance point of the loaded rocket and compare it with the
              simulation. I also need to check every threaded joint, the motor retention and the parachute
              packing.
            </p>
          </div>
          <FigureCard
            src="/images/level1/Fig-8.png"
            caption="Printed sections and the assembled test hardware."
            fit="cover"
          />
        </div>
        <ProjectActions
          primary={{
            href: 'https://doi.org/10.2514/6.2026-112524',
            label: 'Read the AIAA paper',
            external: true,
          }}
          secondary={{ href: '/contact', label: 'Ask me about BEAMS' }}
        />
      </Section>

      <NextProject href="/projects/young-dawgs" />
    </article>
  );
}
