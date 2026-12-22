import { NextProject } from '@/components/NextProject';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectStats } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';

export const metadata = { title: 'Governor’s Honors Program' };

const stats = [
  { label: 'Session', value: 'Summer 2025 · Four weeks' },
  { label: 'Lab team', value: 'ERAS2 propulsion' },
  { label: 'Major', value: 'Mechanical & Aerospace Engineering' },
];

export default function GhpmAeroPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        contain
        image="/images/ghp/Full-GHP-Engineering(Including-Other-Concentrations).jpeg"
        alt="The engineering students at the Governor’s Honors Program"
        badge="Mechanical and aerospace engineering · 2025"
        title="Governor’s Honors Program"
        subtitle="One assignment was to find the notes in a French horn recording. Our summer project was to get an airplane off the ground using ionic wind. Both fit into four weeks at Georgia’s Governor’s Honors Program."
      />
      <ProjectStats items={stats} />
      <Section id="overview" title="A summer in the engineering lab">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            I spent about 65 hours a week in class, in the lab and working on projects with students from
            across Georgia. We studied calculus, thermodynamics and signal processing, then split into teams
            to build ERAS2.
          </p>
          <p>
            I joined the engine team. We were figuring out how to mount four propulsion modules while another
            group was still building the wing.
          </p>
        </div>
      </Section>

      <Section
        id="curriculum"
        title="Finding the notes in a French horn recording"
        kicker="Signal processing"
      >
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            The first plot shows how the sound changed over time. To pick out the notes, I used a fast Fourier
            transform in Python with NumPy. The peaks in the second plot show which frequencies stood out.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src="/images/ghp/Amplitude over Time for Moving Notes.png"
            caption="The original French horn recording. The horizontal axis shows time."
          />
          <FigureCard
            src="/images/ghp/FFT of Moving Note.png"
            caption="The same recording plotted by frequency."
          />
        </div>
      </Section>

      <Section id="workflow" title="From coursework to the aircraft">
        <DecisionGrid
          items={[
            {
              title: 'Physics and calculus',
              detail:
                'We used derivatives and integrals to model motion and loads. For objects with uneven density, we used triple integrals to calculate mass.',
            },
            {
              title: 'Thermodynamics',
              detail:
                'We used Cantera to track how temperature and other properties changed in reacting flows and to check the energy balance.',
            },
            {
              title: 'Lab time',
              detail:
                'Before cutting a part, we agreed on who would build it and how to test it. On ERAS2, we had to share changes to our brackets with the people working on the wing.',
            },
          ]}
        />
      </Section>

      <Section id="selection" title="How I got to GHP">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            A teacher nominated me. After school and district review, I submitted my writing and engineering
            portfolio for state review. The final round included a group engineering challenge, a CAD exercise
            and an individual interview.
          </p>
        </div>
      </Section>

      <NextProject href="/projects/eras2" />
    </article>
  );
}
