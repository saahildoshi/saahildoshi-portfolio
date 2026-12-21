import ProjectHero from '@/components/layout/ProjectHero';
import {
  DecisionGrid,
  ProjectActions,
  ProjectBrief,
  ProjectStats,
  PullQuote,
  TechnicalList,
} from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'ERAS2 ionic aircraft' };

const stats = [
  { label: 'Program intensity', value: '4 weeks · ~65 hr/week' },
  { label: 'Measured output', value: '24 gf total thrust' },
  { label: 'Responsibility', value: 'Engine design & integration' },
];

export default function Eras2ProjectPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image="/images/eras2/Plane-In-Workshop.jpeg"
        alt="The ERAS2 aircraft on a workbench"
        badge="Georgia Governor’s Honors Program · 2025"
        title="ERAS2 ionic aircraft"
        subtitle="When an attachment failed, I documented the break and helped revise the mounts. Our four modules produced about 24 grams-force (0.24 N) of thrust."
      />
      <ProjectStats items={stats} />

      <Section id="overview" title="Fitting the engine to the wing" kicker="Case study">
        <ProjectBrief
          items={[
            {
              label: 'My role',
              title: 'Engine subteam',
              detail: 'I developed electrode concepts and test procedures. After an attachment failed, I documented it and helped move the design toward one-piece brackets and spar-aligned mounting points.',
            },
            {
              label: 'Design challenge',
              title: 'Thrust, mass, and corona stability',
              detail: 'The propulsion system needed repeatable discharge, adequate airflow, safe high-voltage operation, and attachment geometry that the lightweight airframe could actually carry.',
            },
            {
              label: 'Outcome',
              title: 'Four propulsion modules',
              detail: 'Four 20-inch modules produced approximately 6 gf of thrust each and were integrated into the completed aircraft for launch and flight testing.',
            },
          ]}
        />
        <div className="grid gap-10 pt-4 lg:grid-cols-[1.25fr,0.75fr]">
          <div className="space-y-5">
            <p>
              ERAS2 was the capstone for GHP’s Mechanical & Aerospace Engineering major. Our cohort developed a remote aircraft propelled by electrohydrodynamic thrust: a high-voltage field ionizes and accelerates air without a propeller or other moving propulsion components.
            </p>
            <p>
              I worked primarily on the engine system while supporting airfoil analysis and CAD integration. The work moved continuously between electrode geometry, physical tests, mass estimates, structural interfaces, and failure documentation in Jira.
            </p>
          </div>
          <PullQuote>The four modules had to fit a wing we were building at the same time.</PullQuote>
        </div>
      </Section>

      <Section id="development" title="Why we split the engine into four modules" kicker="Design evolution">
        <DecisionGrid
          items={[
            {
              label: 'V1 · Discharge',
              title: 'Reject weak electrode concepts',
              detail: 'Wire cathodes and copper-plated anodes did not provide the conductivity, corona stability, or mass efficiency we needed. Serrated sheet metal produced a stronger, more visible discharge.',
            },
            {
              label: 'V2 · Modularity',
              title: 'Break the span into testable units',
              detail: 'We replaced heavy wing-length concepts with modular units aligned to structural ribs. This made electrode spacing repeatable and allowed damaged sections to be swapped quickly.',
            },
            {
              label: 'V3 · Integration',
              title: 'Stack four flight-ready modules',
              detail: 'The final system used four 20-inch units, acrylic brackets, dual sheet-metal anodes, one serrated cathode per unit, and a dedicated transformer for each module.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-3">
          <FigureCard src="/images/eras2/Engine-Initial-Design.png" caption="Early engine concept before the team split the span into replaceable modules." />
          <FigureCard
            src="/images/eras2/Engine-Thrust-Test-Rig.jpeg"
            caption="Final electrode modules in the rigid thrust-test fixture."
            fit="cover"
          />
          <FigureCard
            src="/images/eras2/FEA-Final-Engine-Design.png"
            caption="Structural analysis used to evaluate the final engine support geometry."
          />
        </div>
      </Section>

      <Section id="verification" title="What changed after a mount failed" kicker="Verification">
        <TechnicalList
          items={[
            { label: 'Thrust method', value: 'A rigid fixture transferred the engine force to a scale. We used the change in the reading to compare thrust in grams-force (gf) across geometries.' },
            { label: 'Electrical load', value: 'Each high-voltage transformer drew approximately 0.7 A at 12 V, making power distribution and safe clearances part of the integration problem.' },
            { label: 'Flow comparison', value: 'Copper wrapping did not materially improve airflow: approximately 2.3 m/s compared with a 2.37 m/s control, so the added mass was rejected.' },
            { label: 'Corrective action', value: 'After an attachment failure, I documented the nonconformance and helped move the design toward one-piece brackets and spar-aligned hardpoints.' },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-[0.8fr,1.2fr]">
          <FigureCard
            src="/images/eras2/Anode-Fabrication.jpg"
            caption="Fabricating a lightweight electrode support with repeatable spacing."
            portrait
            fit="cover"
          />
          <FigureCard
            src="/images/eras2/Plane-In-Workshop.jpeg"
            caption="Integrated airframe in the lab, showing the spanwise engine installation and central electronics bay."
            portrait
            fit="cover"
            position="object-center"
          />
        </div>
      </Section>

      <Section id="flight" title="Flight testing" kicker="Outcome">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-start">
          <div className="space-y-5">
            <p>
              The final engine produced approximately <strong className="text-white">24 gf of total measured thrust</strong>. The rectangular WASP-derived wing simplified manufacturing while providing a broad lift-to-drag plateau, and spar-integrated hardpoints resolved the primary engine attachment risk.
            </p>
            <p>
              The resulting aircraft progressed from a workshop assembly to launcher tests and a functioning airborne system. More importantly, the project established a disciplined loop: test, document, correct, and verify at the system level.
            </p>
          </div>
          <FigureCard
            src="/images/eras2/ERAS2-Plane-Flying.jpeg"
            caption="ERAS2 airborne during the final test campaign."
            fit="cover"
          />
        </div>
        <FigureCard
          src="/images/eras2/Full-Team-Photo-With-Plane.PNG"
          caption="The ERAS2 cohort with the completed electroaerodynamic aircraft."
          wide
          fit="cover"
          position="object-center"
        />
      </Section>

      <Section id="documentation" title="Project records" kicker="Next">
        <p className="max-w-3xl">
          The project was managed with Jira design tickets, test plans, and nonconformance reports, including ERAS2-7, ERAS2-8, ERAS2-101, and ERAS2-137. The broader GHP page explains the coursework and residential program surrounding this capstone.
        </p>
        <ProjectActions
          primary={{ href: '/projects/ghp-mechanical-aero', label: 'View GHP program' }}
          secondary={{ href: '/images/eras2/Anode%20Blades.pdf', label: 'Open anode drawing' }}
        />
      </Section>
    </article>
  );
}
