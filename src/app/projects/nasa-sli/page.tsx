import { NextProject } from '@/components/NextProject';
import { AssemblyViewer } from '@/components/AssemblyViewer';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectActions, ProjectStats, TechnicalList } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'Project RANCH' };

const stats = [
  { label: 'Demonstration apogee', value: '4,274.8 ft' },
  { label: 'Mission target', value: '4,300 ft' },
  { label: 'My role', value: 'Payload Team Lead' },
];

export default function NasaSliPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image="/images/nasa-sli/Onsite-Setup-Photo.png"
        alt="Our team checking Project RANCH on the field table"
        badge="NASA Student Launch · 2024–2025"
        title="Project RANCH"
        subtitle="Our 360° camera needed a clear view from the nose of the rocket. As payload lead, I had to fit it in the same space we used to adjust the weight of the nose cone."
      />
      <ProjectStats items={stats} />
      <Section id="assembly" title="Where the camera sits" kicker="Design review CAD">
        <div className="grid items-center gap-8 lg:grid-cols-[1.4fr_1fr]">
          <AssemblyViewer kind="rocket" />
          <div className="space-y-5">
            <p>
              Choose <strong>My payload</strong> to see the camera mount. Switch to <strong>Exploded</strong>{' '}
              to see where the rocket separates. Drag the model to turn it.
            </p>
            <p>
              This model comes from our NASA design review. The web model simplifies the hardware and uses
              color to distinguish the sections.
            </p>
            <a className="text-accentneongreen underline" href="#overview">
              See the camera mount
            </a>
          </div>
        </div>
      </Section>

      <Section id="overview" title="The removable camera mount" kicker="Oconee County Rocketry Association">
        <div className="grid items-start gap-6 md:grid-cols-2">
          <FigureCard
            ratio="4/3"
            src="/images/nasa-sli/NoseCone-RealLife-Image.png"
            caption="The two parts unscrewed on the workbench. The threads are visible at the end of the red section."
          />
          <FigureCard
            ratio="4/3"
            src="/images/nasa-sli/NoseCone-and-Camera-Assembly.png"
            caption="The removable nose cone and 360° camera mount in our NASA Student Launch report."
            sizes="(min-width: 768px) 48vw, 100vw"
          />
        </div>
        <div className="grid gap-10 pt-4 lg:grid-cols-[1.25fr,0.75fr]">
          <div className="space-y-5">
            <p>
              Moving the camera also moved the rocket’s center of gravity. I worked with the rest of the team
              to fit the mount around the sensors and coupler, leaving room to reach the wiring at the field.
            </p>
            <p>
              To adjust the balance while keeping the camera in place, we changed the amount of plastic inside
              the print.
            </p>
          </div>
          <FigureCard
            src="/images/nasa-sli/Camera-Holder.png"
            caption="The threaded camera holder in CAD."
            ratio="5/3"
          />
        </div>
      </Section>

      <Section id="vehicle" title="The rocket we flew" kicker="RANCH">
        <TechnicalList
          items={[
            {
              label: 'Airframe',
              value:
                '92 in long and 4 in across, with roll-wrapped fiberglass tubes, matching couplers and removable Delrin fins.',
            },
            {
              label: 'Motor',
              value: 'AeroTech K1100T reload in a 54 mm mount with an aluminum thrust structure.',
            },
            {
              label: 'Simulated stability',
              value: 'OpenRocket predicted a margin of about 1.6–2.0 calibers during the motor burn.',
            },
            {
              label: 'Recovery plan',
              value:
                'An 18 in drogue at apogee, followed by a 48 in main parachute about 650 ft above the ground.',
            },
            {
              label: 'Avionics',
              value:
                'Two RRC3+ altimeters, each with independent power and deployment charges, plus a Featherweight GPS.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/nasa-sli/Full-Rocket-Exploded-CAD.png"
            caption="From the booster to the nose cone, with the avionics and payload bays separated."
          />
          <FigureCard
            src="/images/nasa-sli/Final-Dimensioned-Rocket.png"
            caption="Final dimensions for the 92-inch vehicle."
          />
        </div>
      </Section>

      <Section id="payload" title="Inside the ACORN payload">
        <DecisionGrid
          items={[
            {
              title: 'Protecting the sensors',
              detail:
                'Our payload bay kept the sensors and the small STEMnaut passenger clear of the loads from parachute deployment.',
            },
            {
              title: 'Tracking the flight',
              detail:
                'We logged peak speed, altitude and landing time. The Featherweight GPS kept transmitting after the rocket landed.',
            },
            {
              title: 'Fitting the mount',
              detail:
                'I had to leave the separation joint clear when I attached the camera mount to the removable nose cone.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/nasa-sli/Payload-Bay-Assembly.png"
            caption="The ACORN bay with its sensors in place."
          />
          <FigureCard
            src="/images/nasa-sli/AvBay-Assembled-RealLife-Picture.png"
            caption="Our avionics bay during assembly."
            fit="cover"
          />
        </div>
      </Section>

      <Section id="verification" title="From OpenRocket to the launch rail" kicker="Two test flights">
        <DecisionGrid
          columns={2}
          items={[
            {
              title: 'Before we built it',
              detail:
                'We used OpenRocket to compare motors and estimate how the balance point, drag and parachute sizes would affect the flight.',
            },
            {
              title: 'On the ground',
              detail:
                'We checked that the charges would release the shear pins and that the harnesses could pull clear. We checked each altimeter separately.',
            },
            {
              title: 'After each flight',
              detail:
                'We compared the altitude trace with the simulation and checked when the parachutes opened. We also inspected the joints after landing.',
            },
            {
              title: 'At the pad',
              detail:
                'Our checklist covered the couplers, harness routing and arming switches. We could arm the electronics from outside the airframe.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/nasa-sli/Simulated-Vs-Real-Altimeter-Graph.png"
            caption="Our predicted altitude alongside the altimeter recording."
          />
          <FigureCard
            src="/images/nasa-sli/Rocket-On-Pad-Picture.png"
            caption="RANCH on the launch rail."
            fit="cover"
          />
        </div>
      </Section>

      <Section id="outreach" title="Why does the rocket beep?" kicker="Outreach">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            That was one of the questions students asked when we brought in the rocket. It gave me a way to
            explain what an altimeter measures and how the rocket knows when to open its parachutes. I helped
            teach about 250 students from kindergarten through eighth grade.
          </p>
        </div>
      </Section>

      <Section id="outcome" title="25.2 feet below our target" kicker="Demonstration flight · Dalzell, SC">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-start">
          <div className="space-y-5">
            <p>
              On{' '}
              <a className="underline" href="/Final-NASA-SLI-Document.pdf#page=277">
                March 9, 2025, in Dalzell
              </a>
              , we flew RANCH with ACORN installed. The altimeter data in{' '}
              <a className="underline" href="/Final-NASA-SLI-Document.pdf#page=286">
                Table 67
              </a>{' '}
              put us at <strong className="text-white">4,274.8 ft</strong>, or 25.2 ft below target.
            </p>
            <p>
              The same report lists 4,290 ft in{' '}
              <a className="underline" href="/Final-NASA-SLI-Document.pdf#page=282">
                section 5.8.2
              </a>
              . I have used the table value here because it also appears in our{' '}
              <a className="underline" href="/Final-NASA-SLI-Document.pdf#page=288">
                flight analysis
              </a>
              .
            </p>
          </div>
          <FigureCard
            src="/images/nasa-sli/Flight-Altimeter-Graph.png"
            caption="The altimeter trace from the demonstration flight. Team report, figure 101."
          />
        </div>
      </Section>

      <Section id="documentation" title="Flight report and drawings">
        <p className="max-w-3xl">
          Section 5 covers the demonstration flight. The drawings include the camera mount and the joints
          between sections.
        </p>
        <ProjectActions
          primary={{ href: '/Final-NASA-SLI-Document.pdf', label: 'Download full report' }}
          secondary={{ href: '/Final-SLI-Technical-Drawings.pdf', label: 'Open drawing package' }}
        />
      </Section>

      <NextProject href="/projects/level1" />
    </article>
  );
}
