import AnimatedHero from '@/components/animated/AnimatedHero';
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

const base = '/images/uga-airfoil';

const stats = [
  { label: 'Research duration', value: '8 weeks · 8 hr/day' },
  { label: 'Peak measured L/D in paper', value: '3.50' },
  { label: 'Recognition', value: 'AIAA Region II · First Place' },
];

// Paired 8 m/s tunnel conditions and corresponding Reynolds numbers in paper Tables 3–4.
const efficiencyAtEight = [
  { airfoil: 'GOE 265 (peregrine-inspired)', measured: 3.17, predicted: 22.48 },
  { airfoil: 'NACA 5415', measured: 2.33, predicted: 5.20 },
  { airfoil: 'GenAI', measured: 1.25, predicted: 1.42 },
];

export default function UgaAirfoilResearchPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <AnimatedHero
        image={`${base}/Cashton&Saahil-Presenting.jpeg`}
        badge="University of Georgia · Pidaparti Research Lab"
        title="Comparing bio-inspired and AI-designed airfoils"
        subtitle="The prediction for one wing was seven times the lift-to-drag ratio we measured. I used the tunnel results to examine what a two-dimensional model leaves out."
      />
      <ProjectStats items={stats} />

      <Section id="comparison" title="Wind-tunnel measurements and 2D predictions" kicker="AIAA results">
        <figure className="border border-white/10 bg-surface/70 p-4 sm:p-6">
          <h3 className="font-medium text-white">Lift-to-drag ratio at 8 m/s and 0° angle of attack</h3>
          <div className="mt-4 space-y-4">
            {efficiencyAtEight.map(({ airfoil, measured, predicted }) => (
              <div key={airfoil}>
                <h4 className="text-sm font-medium text-white">{airfoil}</h4>
                {[
                  { label: 'Measured', value: measured, color: 'bg-accentneongreen' },
                  { label: 'Predicted', value: predicted, color: 'bg-cyan-300' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="mt-2 grid grid-cols-[5rem,1fr,3rem] items-center gap-2 font-mono text-xs">
                    <span>{label}</span>
                    <div aria-hidden="true" className="h-2 bg-primary">
                      <div className={`h-full ${color}`} style={{ width: `${value / 25 * 100}%` }} />
                    </div>
                    <span className="text-right tabular-nums">{value.toFixed(2)}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
          <figcaption className="mt-5 border-t border-white/10 pt-4 text-sm">
            At this shared test condition, measurements and NeuralFoil gave the same ordering. The largest gap was for GOE 265 (3.17 measured versus 22.48 predicted). The 2D model omits finite-wing effects such as induced drag. <a href="/Integrated_Aero_Structural_Optimization_of_Bio_Inspired_and_Generative_AI_Airfoils_with_Internal_Lattice_Architectures_Final.pdf#page=6" className="underline">AIAA paper, Tables 3–4</a>
          </figcaption>
        </figure>
      </Section>

      <Section id="overview" title="The research question required both computation and experiment" kicker="Case study">
        <ProjectBrief
          items={[
            {
              label: 'My role',
              title: 'Full-pipeline student researcher',
              detail: 'I used XFOIL to screen profiles and built Fusion 360 models with common chord, span, and mounting interfaces so the tunnel comparison could focus on profile geometry.',
            },
            {
              label: 'Research question',
              title: 'Nature, AI, or conventional design?',
              detail: 'We compared peregrine- and hawk-inspired sections, a generative-AI candidate, and a conventional control under matched analysis and test conditions.',
            },
            {
              label: 'Outcome',
              title: 'Awarded research and a conference paper',
              detail: 'The science-fair study earned regional gold and advanced to state competition; our AIAA paper won Region II Conference High School Category First Place.',
            },
          ]}
        />
        <div className="grid gap-10 pt-4 lg:grid-cols-[1.25fr,0.75fr]">
          <div className="space-y-5">
            <p>
              The study asked whether wing sections derived from high-performance birds would outperform both an AI-proposed geometry and a conventional baseline at the low-Reynolds-number conditions available in our wind tunnel.
            </p>
            <p>
              I spent full working days in the UGA lab for approximately eight weeks. That continuity allowed the project to develop as a research loop: screen computationally, manufacture consistently, measure physically, investigate disagreement, and communicate the limits of the result.
            </p>
          </div>
          <PullQuote>Simulation narrowed the design space; physical testing determined which conclusions were defensible.</PullQuote>
        </div>
      </Section>

      <Section id="method" title="A controlled workflow kept geometry as the main variable" kicker="Method">
        <DecisionGrid
          items={[
            {
              label: '01 · Define',
              title: 'Create a comparable candidate set',
              detail: 'Peregrine and hawk sections, an AI-generated profile, and a control were normalized into consistent coordinate definitions and screened for manufacturability.',
            },
            {
              label: '02 · Analyze',
              title: 'Use XFOIL to pre-screen performance',
              detail: 'Viscous panel-method analysis estimated lift coefficient, drag coefficient, and L/D across angle of attack and representative Reynolds numbers.',
            },
            {
              label: '03 · Fabricate',
              title: 'Hold hardware variables constant',
              detail: 'Fusion 360 models used consistent chord, span, and mounting interfaces before 3D printing and surface finishing.',
            },
            {
              label: '04 · Validate',
              title: 'Repeat matched wind-tunnel tests',
              detail: 'Fixed-angle mounts, baseline runs, repeated trials, and force logging supported comparison with the computational trends.',
            },
          ]}
          columns={2}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard src={`${base}/Peregrine-Falcon-Inspired-Airfoil-Drawing.png`} caption="Peregrine-inspired profile transferred into a manufacturable section." />
          <FigureCard src={`${base}/Peregrine-Falcon-Inspired-CAD-Model.png`} caption="Corresponding Fusion 360 model with controlled span and test interface." />
        </div>
      </Section>

      <Section id="analysis" title="Computational results guided what entered the tunnel" kicker="XFOIL & CAD">
        <TechnicalList
          items={[
            { label: 'Primary outputs', value: 'Lift coefficient, drag coefficient, and lift-to-drag ratio across angle of attack.' },
            { label: 'Comparison basis', value: 'Matched Reynolds-number ranges and consistent geometry conventions across all four candidates.' },
            { label: 'Fabrication control', value: 'Common mounting features and dimensions reduced hardware differences unrelated to the airfoil profile.' },
            { label: 'Interpretation limit', value: 'XFOIL provided a two-dimensional numerical baseline; the wind-tunnel models included surface finish, alignment, and finite-span effects.' },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard src={`${base}/Peregrine-Falcon-XFOIL-Results-Graph.png`} caption="Peregrine-inspired XFOIL polar used during candidate screening." />
          <FigureCard src={`${base}/CP-Metrics-Results-Graph.png`} caption="Composite comparison of control, bio-inspired, and AI-designed sections." />
        </div>
      </Section>

      <Section id="results" title="The strongest designs excelled in different metrics" kicker="Findings">
        <DecisionGrid
          items={[
            {
              label: 'Measured efficiency',
              title: 'GOE 265 · L/D 3.17–3.50',
              detail: 'The peregrine-inspired wing returned stable measurements across all four speeds in the conference paper.',
            },
            {
              label: 'Stability limit',
              title: 'GenAI and NACA 5415',
              detail: 'Both wings became unstable above 10 m/s in the paper’s mounting setup.',
            },
            {
              label: 'Computational benchmark',
              title: 'Hawk-inspired S1223',
              detail: 'The conference paper included this profile in its 2D prediction matrix only.',
            },
          ]}
        />
        <div className="grid gap-6 md:grid-cols-2">
          <FigureCard src={`${base}/Final-Formative-Testing-Results.png`} caption="Formative tunnel runs used to refine setup and calibration." />
          <FigureCard src={`${base}/Final-WindTunnel(Summative-Testing)-Results.png`} caption="Science-fair summative tunnel measurements from the earlier study." />
        </div>
        <p>
          XFOIL supported the earlier candidate screening. The conference paper used NeuralFoil for the paired comparison above and discussed induced drag and mounting effects as contributors to the measured differences.
        </p>
      </Section>

      <Section id="communication" title="The work had to remain understandable beyond the lab" kicker="Research communication">
        <div className="grid gap-10 lg:grid-cols-[0.8fr,1.2fr] lg:items-start">
          <div className="space-y-5">
            <p>
              I first translated the research into a regional science-fair presentation with a physical interchangeable-wing demonstrator, plots, methods, and a clear account of experimental limitations. That presentation earned a regional gold medal and advanced to the state competition; the original science-fair board remains available below as supporting evidence.
            </p>
            <p>
              Cashton and I later presented the paper at the AIAA Region II Student Conference, where it received <strong className="text-white">High School Category First Place</strong>. Presenting the work in both settings reinforced a central research skill: technical depth only becomes useful when the assumptions, evidence, and uncertainty can be explained clearly to different audiences.
            </p>
          </div>
          <FigureCard
            src={`${base}/Cashton&Saahil-With-Award.jpeg`}
            caption="Cashton and me with our AIAA Region II Conference High School Category First Place awards."
            fit="cover"
          />
        </div>
        <FigureCard
          src={`${base}/Demonstration-Plane-Interchangeable-Wings-Picture.png`}
          caption="Interchangeable-wing aircraft used to make the geometry comparison tangible during presentation and outreach."
          wide
        />
        <ProjectActions
          primary={{ href: 'https://doi.org/10.2514/6.2026-111476', label: 'Read the AIAA paper', external: true }}
          secondary={{ href: '/Wing-Performance-Characteristics-Science-Fair.png', label: 'Open science-fair board' }}
        />
      </Section>
    </article>
  );
}
