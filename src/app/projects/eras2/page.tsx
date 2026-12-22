import { NextProject } from '@/components/NextProject';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectActions, ProjectStats, TechnicalList } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'ERAS2 ionic aircraft' };

const stats = [
  { label: 'Engine', value: 'Four 20-inch modules' },
  { label: 'Measured thrust', value: '24 gf total · about 0.24 N' },
  { label: 'My team', value: 'Propulsion' },
];

export default function Eras2ProjectPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image="/images/eras2/Prepping-Plane-For-Test.jpeg"
        alt="Our team preparing the ERAS2 wing for testing"
        badge="Georgia Governor’s Honors Program · 2025"
        title="ERAS2 ionic aircraft"
        subtitle="We built an airplane that pushed air without a propeller. I worked on the electrodes and the thrust tests, then helped change the way we attached the engine after a mount broke."
      />
      <ProjectStats items={stats} />
      <Section id="overview" title="How the engine moved air">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            A high voltage between the electrodes ionizes the air. As the ions move across the gap, they
            collide with neutral air molecules and push them along. That moving air produces thrust.
          </p>
          <p>
            I worked on the electrode shapes and how we would test them. Our wing and engine teams were
            building at the same time, so every change to the size or weight of the engine affected where we
            could mount it.
          </p>
        </div>
      </Section>

      <Section id="development" title="Why we split the engine into four modules">
        <DecisionGrid
          items={[
            {
              title: 'The electrodes',
              detail:
                'We tried wire cathodes and copper-plated anodes. Serrated sheet metal gave us a stronger, more visible discharge.',
            },
            {
              title: 'The span',
              detail:
                'Our first design ran the length of the wing and was too heavy. Shorter sections lined up with the wing ribs, made it easier to keep the electrode spacing consistent and let us replace one damaged unit.',
            },
            {
              title: 'The final assembly',
              detail:
                'Each 20-inch module had two sheet-metal anodes, a serrated cathode, acrylic brackets and its own transformer.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-3">
          <FigureCard
            src="/images/eras2/Engine-Initial-Design.png"
            caption="Early engine concept before the team split the span into replaceable modules."
          />
          <FigureCard
            src="/images/eras2/Engine-Thrust-Test-Rig.jpeg"
            caption="Final electrode modules in the rigid thrust-test fixture."
            fit="cover"
          />
          <FigureCard
            src="/images/eras2/FEA-Final-Engine-Design.png"
            caption="Our structural model of the engine supports."
          />
        </div>
      </Section>

      <Section id="verification" title="What we kept after testing">
        <TechnicalList
          items={[
            {
              label: 'Thrust',
              value:
                'A rigid fixture transferred the force to a scale. We compared the change in the scale reading in grams-force (gf) for each design.',
            },
            { label: 'Electrical load', value: 'Each transformer drew about 0.7 A at 12 V.' },
            {
              label: 'Copper wrapping',
              value:
                'Air speed was about 2.3 m/s with the wrap and 2.37 m/s without it. We left off the extra copper.',
            },
            {
              label: 'Broken mount',
              value:
                'I documented the failure and helped redesign the mounts around one-piece brackets attached along the wing spar.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-[0.85fr,1.15fr]">
          <FigureCard
            src="/images/eras2/Anode-Fabrication.jpg"
            caption="Making the support that keeps the electrodes spaced apart."
            ratio="4/5"
            fit="contain"
          />
          <FigureCard
            src="/images/eras2/Plane-In-Workshop.jpeg"
            caption="The engine runs along the wing, with the electronics in the center."
            ratio="1/1"
            fit="contain"
            position="object-center"
          />
        </div>
      </Section>

      <Section id="flight" title="From the bench to the launcher">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-start">
          <div className="space-y-5">
            <p>
              Each module produced about 6 gf of thrust on the bench. Together the four modules produced{' '}
              <strong className="text-white">about 24 gf</strong>. We mounted them along the spar of a
              rectangular wing based on the WASP design.
            </p>
            <p>
              The rectangular wing was easier to build and had a broad range of angles with similar
              lift-to-drag ratios. Once the engine was in place, we took the plane out for launcher and flight
              tests.
            </p>
          </div>
          <FigureCard
            src="/images/eras2/ERAS2-Plane-Flying.jpeg"
            caption="ERAS2 in the air during a flight test."
            fit="cover"
          />
        </div>
        <FigureCard
          src="/images/eras2/Full-Team-Photo-With-Plane.PNG"
          caption="Our team with the finished aircraft."
          wide
          fit="cover"
          position="object-center"
        />
      </Section>

      <Section id="documentation" title="Engine drawings and test records">
        <p className="max-w-3xl">
          We tracked the designs, tests and broken mount in Jira. Our records include ERAS2-7, ERAS2-8,
          ERAS2-101 and ERAS2-137.
        </p>
        <ProjectActions
          primary={{ href: '/projects/ghp-mechanical-aero', label: 'My summer at GHP' }}
          secondary={{ href: '/images/eras2/Anode%20Blades.pdf', label: 'Open anode drawing' }}
        />
      </Section>

      <NextProject href="/projects/civil-air-patrol" />
    </article>
  );
}
