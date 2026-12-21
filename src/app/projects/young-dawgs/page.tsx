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

export const metadata = { title: 'Inside a porous material' };

const stats = [
  { label: 'Evaluation sets', value: '20 + 20 samples' },
  { label: 'Full-model mesh', value: '1.26M TRI6' },
  { label: 'Current result', value: '0.005% checkpoint' },
];

export default function YoungDawgsPage() {
  return (
    <article className="min-h-screen bg-primary text-primary-foreground">
      <ProjectHero
        contain
        image="/images/young-dawgs/ansys-stress.png"
        alt="ANSYS stress fields for the same 412-pore specimen"
        badge="UGA Young Dawgs · Bio-Digital Mechanics Lab"
        title="Inside a porous material"
        subtitle="My first mesh failed. I kept all 412 pores in place, rebuilt the mesh and checked one compression result against the original geometry."
      />
      <ProjectStats items={stats} />

      <Section id="checkpoint" title="One compression test in ANSYS" kicker="ANSYS compression">
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-3">
            <FigureCard
              src="/images/young-dawgs/geometry-and-deformation.png"
              caption="The 412-pore specimen before compression and the recovered ANSYS boundary at true scale, without deformation magnification."
              sizes="(min-width: 1024px) 50vw, 100vw"
              fit="contain"
            />
            <FigureCard
              src="/images/young-dawgs/mesh-before-after.png"
              caption="Local comparison of the rejected and accepted fine meshes. The boundary is unchanged while midside placement and element quality improve."
              fit="contain"
            />
            <FigureCard
              src="/images/young-dawgs/ansys-stress.png"
              caption="Recovered normal and equivalent stress fields from the same independently checked native result."
              sizes="(min-width: 1024px) 50vw, 100vw"
              fit="contain"
            />
          </div>
          <p className="text-sm">
            <a className="underline" href="https://github.com/saahildoshi/Young-Dawgs/tree/54fad159bf5705db56e03963d41e1adce8c58c6c/experiments/pipeline_v0.6.5/run_001/figures">Geometry and stress fields · Young Dawgs v0.6.5, run 001</a>
          </p>
          <div className="grid gap-10 lg:grid-cols-[1.2fr,0.8fr]">
            <div className="space-y-5">
              <p>
                I checked the full 412-pore model at 0.005% compression. Moving the plate by 0.000512 mm produced a nominal compressive stress of about 0.00590 MPa in ANSYS.
              </p>
              <p>
                I could trace that result back through the contact model and mesh to the original geometry. With one verified loading point, I cannot establish an effective modulus, draw a stress-strain curve or rank materials.
              </p>
            </div>
            <PullQuote>All 412 pores survived the change in mesh.</PullQuote>
          </div>
        </div>
      </Section>

      <Section id="question" title="How does pore geometry affect a material?" kicker="Research objective">
        <ProjectBrief
          items={[
            {
              label: 'Generation',
              title: 'Create controlled microstructures',
              detail: 'LLM-written procedural programs generate 256 × 256 binary structures under fixed geometry and connectivity conventions.',
            },
            {
              label: 'Evaluation',
              title: 'Measure more than visual similarity',
              detail: 'Separate 20-sample development and held-out sets are evaluated using solid fraction, correlation, lineal-path, thickness, and connectivity metrics.',
            },
            {
              label: 'My decision',
              title: 'Keep the boundary and quality threshold fixed',
              detail: 'When the fine mesh missed the 10° minimum-angle requirement, I revised the meshing strategy. The new mesh passed at 11.404° with the same specimen boundary and acceptance threshold.',
            },
          ]}
        />
        <div className="grid gap-10 pt-4 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-5">
            <p>
              The project asks whether an AI-assisted design workflow can reproduce important characteristics of a reference microstructure while preserving enough geometric and topological integrity for mechanical analysis. A structure that looks plausible is not sufficient if it disconnects, changes under export, or cannot be meshed reliably.
            </p>
            <p>
              My role is to build and validate the computational pipeline: generate structures, compute quantitative descriptors, preserve boundaries through vector conversion, prepare finite-element meshes, and maintain an evidence trail that separates accepted results from failed or provisional runs.
            </p>
          </div>
          <PullQuote>I wanted to know whether the mesh still described the same 412 pores.</PullQuote>
        </div>
      </Section>

      <Section id="evaluation" title="Comparing pore patterns" kicker="Morphology evaluation">
        <TechnicalList
          items={[
            { label: 'Representation', value: '256 × 256 binary arrays with explicit solid and void definitions and four-neighbor connectivity.' },
            { label: 'Sampling', value: '20 development seeds and 20 held-out seeds support iteration without evaluating only on the structures used during development.' },
            { label: 'Descriptors', value: 'Solid fraction, two-point correlation, lineal-path statistics, thickness, component counts, and directional percolation characterize geometry and topology.' },
            { label: 'Reproducibility', value: 'Seeded runs, manifests, hashes, frozen evaluators, and saved receipts preserve the exact configuration behind each accepted result.' },
          ]}
        />
        <DecisionGrid
          items={[
            {
              label: 'Failure mode',
              title: 'A structure can match scalar metrics and still disconnect',
              detail: 'Connectivity and percolation are checked explicitly rather than inferred from similar solid fraction or pore statistics.',
            },
            {
              label: 'Failure mode',
              title: 'Geometry can drift during conversion',
              detail: 'Raster-to-vector and simplification stages are checked against the source boundary before any mechanical result is accepted.',
            },
            {
              label: 'Acceptance logic',
              title: 'A pass must be traceable',
              detail: 'The accepted evaluator and source artifacts remain frozen so later pipeline improvements do not silently rewrite earlier evidence.',
            },
          ]}
        />
      </Section>

      <Section id="meshing" title="Rebuilding the mesh around 412 pores" kicker="Geometry and finite elements">
        <div className="space-y-5">
          <div className="space-y-5">
            <p>
              The initial fine mesh failed the frozen 10° minimum-angle gate at 8.28°. I changed the meshing strategy without changing the immutable vector boundary or relaxing the acceptance threshold.
            </p>
            <p>
              The revised mesh passed at 11.404° with 2,766,505 nodes and 1,261,670 quadratic triangular elements. That result established a defensible input for the full microstructure model rather than forcing a mechanically convenient geometry.
            </p>
          </div>
          <a href="#checkpoint" className="text-accentneongreen underline">Compare the mesh and stress fields above</a>
        </div>
        <FigureCard
          src="/images/young-dawgs/ansys-compression-setup.png"
          caption="Full 10.24 × 10.24 mm specimen between separate rigid contact plates. The imported model retains all 412 pores."
          wide
          fit="contain"
        />
      </Section>

      <Section id="next" title="What I still need to test" kicker="Current work">
        <DecisionGrid
          columns={2}
          items={[
            {
              label: 'Repeatability',
              title: 'Reproduce the accepted checkpoint',
              detail: 'Confirm that the same model and evidence path produce consistent fields, reactions, and contact behavior.',
            },
            {
              label: 'Numerics',
              title: 'Qualify mesh and contact sensitivity',
              detail: 'Determine whether the recovered response is stable to justified changes in discretization, contact settings, and output handling.',
            },
            {
              label: 'Loading',
              title: 'Add strain points prospectively',
              detail: 'Only after the checkpoint is qualified should the model advance toward a small multi-point response sequence.',
            },
            {
              label: 'Research boundary',
              title: 'Preserve provisional assumptions',
              detail: 'Material properties, plane-stress thickness, and loading choices remain computational assumptions until independently justified.',
            },
          ]}
        />
        <ProjectActions
          primary={{ href: 'https://engineering.uga.edu/team_member/xianqiao-wang/', label: 'View the UGA lab profile', external: true }}
          secondary={{ href: '/contact', label: 'Discuss the research' }}
        />
      </Section>
    </article>
  );
}
