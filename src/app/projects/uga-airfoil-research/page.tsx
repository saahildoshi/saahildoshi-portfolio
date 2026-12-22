import { NextProject } from '@/components/NextProject';
import ProjectHero from '@/components/layout/ProjectHero';
import { DecisionGrid, ProjectActions, ProjectStats } from '@/components/layout/CaseStudy';
import { FigureCard } from '@/components/layout/FigureCard';
import { Section } from '@/components/layout/Section';
const base = '/images/uga-airfoil';
export const metadata = { title: 'Airfoils in the wind tunnel' };

const stats = [
  { label: 'Time in the lab', value: 'Eight weeks at UGA' },
  { label: 'Best measured lift-to-drag ratio', value: '3.50' },
  { label: 'AIAA Region II', value: '1st in the high school category' },
];
// Paired 8 m/s tunnel conditions and corresponding Reynolds numbers in paper Tables 3–4.
const efficiencyAtEight = [
  { airfoil: 'GOE 265 (peregrine-inspired)', measured: 3.17, predicted: 22.48 },
  { airfoil: 'NACA 5415', measured: 2.33, predicted: 5.2 },
  { airfoil: 'GenAI', measured: 1.25, predicted: 1.42 },
];

export default function UgaAirfoilResearchPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        image={`${base}/Cashton&Saahil-Presenting.jpeg`}
        alt="Saahil and his research partner presenting the wing study"
        badge="University of Georgia · Pidaparti Research Lab"
        title="Airfoils in the wind tunnel"
        subtitle="The peregrine-inspired wing came out ahead in the wind tunnel, just as the model predicted. What surprised me was the size of the gap between the two results."
      />
      <ProjectStats items={stats} />
      <Section
        id="comparison"
        title="Predicted and measured lift-to-drag ratios"
        kicker="8 m/s · 0° angle of attack"
      >
        <figure className="border border-white/10 bg-surface/70 p-4 sm:p-6">
          <div className="mt-4 space-y-4">
            {efficiencyAtEight.map(({ airfoil, measured, predicted }) => (
              <div key={airfoil}>
                <h3 className="text-sm font-medium text-white">{airfoil}</h3>
                {[
                  { label: 'Measured', value: measured, color: 'bg-accentneongreen' },
                  { label: 'Predicted', value: predicted, color: 'bg-cyan-300' },
                ].map(({ label, value, color }) => (
                  <div
                    key={label}
                    className="mt-2 grid grid-cols-[5rem,1fr,3rem] items-center gap-2 font-mono text-xs"
                  >
                    <span>{label}</span>
                    <div aria-hidden="true" className="h-2 bg-primary">
                      <div className={`h-full ${color}`} style={{ width: `${(value / 25) * 100}%` }} />
                    </div>
                    <span className="text-right tabular-nums">{value.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <figcaption className="mt-5 border-t border-white/10 pt-4 text-sm">
            NeuralFoil ranked the wings in the same order as the tunnel tests but overestimated all three
            ratios. For GOE 265 it predicted 22.48, about seven times the 3.17 we measured.{' '}
            <a
              href="/Integrated_Aero_Structural_Optimization_of_Bio_Inspired_and_Generative_AI_Airfoils_with_Internal_Lattice_Architectures_Final.pdf#page=6"
              className="underline"
            >
              AIAA paper, Tables 3–4
            </a>
          </figcaption>
        </figure>
      </Section>

      <Section id="overview" title="Four profiles, three printed wings">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            Cashton and I compared two bird-inspired profiles, one generated with AI and a conventional NACA
            5415 wing. I screened the profiles in XFOIL and built the models in Fusion 360.
          </p>
          <p>
            We took the peregrine, AI and NACA designs into the tunnel. We only simulated the hawk-inspired
            S1223. It had the highest predicted ratio in the paper.
          </p>
        </div>
      </Section>

      <Section id="method" title="Getting a fair comparison">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            I designed the wings to fit the same mount so we could swap wings without rebuilding the rig. We
            printed and finished the wings, checked the baseline and repeated the runs with the mounts fixed
            at zero degrees.
          </p>
          <p>
            We measured lift and drag at four speeds from 8 to 15 m/s. If a wing shook too much for a steady
            reading, we marked that run as unstable.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src={`${base}/Peregrine-Falcon-Inspired-Airfoil-Drawing.png`}
            caption="The cross section I used for the peregrine wing."
          />
          <FigureCard
            src={`${base}/Peregrine-Falcon-Inspired-CAD-Model.png`}
            caption="The same profile as a wing in Fusion 360."
          />
        </div>
      </Section>

      <Section id="analysis" title="Why the model and tunnel disagreed">
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            I used XFOIL early on to compare the profiles across angles of attack. For the paper, we used
            NeuralFoil to estimate lift and drag at Reynolds numbers close to the tunnel conditions.
          </p>
          <p>
            Both programs model a two-dimensional section. The printed wings have a finite span, so they also
            experience induced drag. Surface finish and alignment could also affect the readings. We could not
            isolate how much each contributed.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src={`${base}/Peregrine-Falcon-XFOIL-Results-Graph.png`}
            caption="Peregrine-inspired XFOIL polar used during candidate screening."
          />
          <FigureCard
            src={`${base}/CP-Metrics-Results-Graph.png`}
            caption="Composite comparison of control, bio-inspired, and AI-designed sections."
          />
        </div>
      </Section>

      <Section id="results" title="Which wings stayed steady?" kicker="Wind tunnel and simulation">
        <DecisionGrid
          items={[
            {
              title: 'Peregrine · GOE 265',
              detail:
                'We got stable readings at all four speeds. The measured lift-to-drag ratio ranged from 3.17 to 3.50 and peaked at 13 m/s.',
            },
            {
              title: 'AI and NACA 5415',
              detail:
                'Above 10 m/s, both models shook too much in the mounts for us to get reliable readings in those runs.',
            },
            {
              title: 'Hawk · S1223',
              detail:
                'NeuralFoil predicted a ratio of 62.19 at a Reynolds number of 150,000. This value comes entirely from simulation.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard
            src={`${base}/Final-Formative-Testing-Results.png`}
            caption="XFOIL estimates from the original science-fair study, including the hawk profile."
          />
          <FigureCard
            src={`${base}/Final-WindTunnel(Summative-Testing)-Results.png`}
            caption="The original science-fair wind tunnel readings. We marked runs as unstable when the wing shook too much to measure."
          />
        </div>
        <div className="max-w-[65ch] space-y-5 text-lg leading-8">
          <p>
            The original board and our later paper give different readings for NACA 5415 at 8 m/s. I used the
            paper’s figures for the comparison at the top of this page.
          </p>
        </div>
      </Section>

      <Section id="communication" title="Showing how the wings worked">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-start">
          <div className="space-y-5">
            <p>
              For the science fair, I built a small plane so I could swap wings in front of the judges and
              show them what changed between tests. The project earned regional gold and advanced to the state
              fair.
            </p>
            <p>
              Cashton and I later presented the study at the AIAA Region II Student Conference. Our paper won{' '}
              <strong className="text-white">first place in the high school category</strong>.
            </p>
          </div>
          <FigureCard
            src={`${base}/Cashton&Saahil-With-Award.jpeg`}
            caption="Cashton and me after our AIAA presentation."
            fit="cover"
          />
        </div>
        <FigureCard
          src={`${base}/Demonstration-Plane-Interchangeable-Wings-Picture.png`}
          caption="The demonstration plane and its interchangeable wings."
          wide
        />
        <ProjectActions
          primary={{
            href: 'https://doi.org/10.2514/6.2026-111476',
            label: 'Read the AIAA paper',
            external: true,
          }}
          secondary={{
            href: '/Wing-Performance-Characteristics-Science-Fair.png',
            label: 'Open science-fair board',
          }}
        />
      </Section>

      <NextProject href="/projects/ghp-mechanical-aero" />
    </article>
  );
}
