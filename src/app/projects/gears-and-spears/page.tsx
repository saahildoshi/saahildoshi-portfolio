import { NextProject } from '@/components/NextProject';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, FileText } from 'lucide-react';
import { AssemblyViewer } from '@/components/AssemblyViewer';
import { PracticeChart } from '@/components/PracticeChart';
import { ProjectStats, TechnicalList } from '@/components/layout/CaseStudy';
import { Section } from '@/components/layout/Section';
import { Compression, Demonstration, Photo, Trials } from './Evidence';

const title = 'Gears & Spears · FIRST Tech Challenge BIOBUZZ 2026–2027';
const description =
  'Saahil Doshi redesigned the flower-descorer for Team 14682, built the original pollen shooter and coached the drive team. The final flower-descorer cleared all four balls in 19 of 20 trials.';
const overview = '/images/gears-and-spears/01-robot-overview.webp';
export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    images: [{ url: overview, alt: 'Overhead view of PEKKA, Team 14682’s BIOBUZZ robot' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [overview] },
};

const notebook = '/gears-and-spears-notebook.pdf';
const documents = [
  ['Team roles and responsibilities', 5],
  ['Pollen and nectar strategy', 45],
  ['Shooter concepts and prototypes', 52],
  ['Velocity tuning', 68],
  ['Wheel-to-ramp gap', 94],
  ['Original contact geometry', 103],
  ['Field trials and the loose joint', 123],
  ['Earlier autonomous routes', 127],
  ['Practice matches and cycle times', 128],
  ['Shooter mount revisions', 133],
  ['Meet standings', 137],
  ['Flower-descorer exploded view', 142],
  ['Shooter exploded view', 144],
  ['Contact piece and arm drawings', 147],
] as const;

export default function GearsAndSpears() {
  return (
    <article>
      <header className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-10 lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-white/75 hover:text-accentneongreen"
          >
            <ArrowLeft size={16} /> All projects
          </Link>
          <h1 className="mb-4 mt-7 text-5xl font-medium leading-none tracking-[-0.04em] text-paper sm:text-6xl">
            Gears &amp; Spears
          </h1>
          <p className="mb-5 text-sm text-accentneongreen">
            Team 14682 · FIRST Tech Challenge BIOBUZZ · 2026–2027
          </p>
          <p className="text-lg leading-8 text-white/80">
            At a meet, our flower-descorer twisted down and caught on the base of the flower. That cost us the
            four balls we needed for our next shots. I redesigned the joint, built a replacement and took it
            back to the field.
          </p>
          <p className="mt-4 text-white/75">
            I also designed and built our first pollen shooter, worked with Kamer Kazanci on the final version
            and coached the drive team.
          </p>
          <a
            href={notebook}
            className="mt-7 inline-flex items-center gap-3 bg-accentneongreen px-5 py-3 font-medium text-primary hover:bg-[#edb779]"
          >
            <FileText size={18} /> Engineering notebook <span className="text-xs">PDF · 206 pp.</span>
          </a>
        </div>
        <Image
          src={overview}
          alt="PEKKA from above with the yellow flower-descorer stowed across the front and the shooter at the rear"
          width={1600}
          height={1200}
          priority
          sizes="(min-width:1024px) 520px,100vw"
        />
      </header>
      <ProjectStats
        items={[
          { label: 'Four-ball clearances', value: '19 / 20 field attempts' },
          { label: 'Team practice shooting', value: '90 / 114 shots · 78.9%' },
          { label: 'Nominal ball compression', value: '53.3% lower' },
        ]}
      />

      <Section id="pekka" title="Inside PEKKA" kicker="December 2026 · Interactive CAD">
        <div className="grid items-center gap-7 lg:grid-cols-[1fr_1.65fr]">
          <div className="space-y-5">
            <p>
              In BIOBUZZ, each flower holds four small balls called pollen. Our robot, PEKKA, reaches into the
              bottom of the flower to knock them loose. Rollers pull them into the robot, and the shooter
              fires them into a tilting target called the hive.
            </p>
            <p>
              Benjamin Sayers came up with the original flower-descorer. I took over the redesign and handled
              the CAD, fabrication, installation and field tests for that mechanism.
            </p>
            <p className="text-sm leading-6 text-white/65">
              Select a subsystem to see how it fits inside PEKKA. The photos below show the parts we built.
            </p>
          </div>
          <AssemblyViewer kind="robot" />
        </div>
      </Section>

      <Section
        id="retrieval"
        title="Why the flower-descorer caught"
        kicker="Field tests · Approximately 3–4 prototypes"
      >
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Photo id="entry" />
          <div className="space-y-4">
            <p>
              During TeleOp, our drivers could correct the approach if PEKKA came in at an angle. In
              autonomous, there was no driver to make that correction. The flower-descorer had to slide in
              low, clear all four balls and fold back above the intake.
            </p>
            <p>
              When the support buckled, the leading edge dug into the base. I started by changing the entry
              angle and stiffening the support.
            </p>
          </div>
        </div>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-medium text-paper">The joint still slipped</h3>
            <p>
              I tried several angles on the field and kept the one that cleared the balls most consistently. I
              printed braces to stiffen the support and added rollers to the outside of the Delrin rods where
              they touched the flower.
            </p>
            <p>
              The mechanism slid in more easily, but the contact piece still turned on the rod. At a meet it
              came loose. I had trouble drilling the hole in the rod accurately enough to get a secure fit. I
              decided to get rid of the drilled joint altogether.
            </p>
          </div>
          <Photo id="rod" />
        </div>
        <details className="border-y border-white/15">
          <summary className="cursor-pointer py-4 font-medium text-accentneongreen">
            Inspect the reinforcement prototypes, rollers and fit check
          </summary>
          <div className="grid items-start gap-5 pb-6 md:grid-cols-3">
            <Photo id="brace" />
            <Photo id="rollers" />
            <Photo id="fit" />
          </div>
        </details>
      </Section>

      <Section id="fabrication" title="Removing the drilled rod joint" kicker="Installed flower-descorer">
        <div className="grid items-center gap-9 md:grid-cols-[.85fr_1.15fr]">
          <Photo id="final" />
          <div className="space-y-5">
            <p>
              I printed one piece that spanned both Delrin arms and fastened it with two screws per side.
              Spacing the screws apart kept the piece from pivoting and held the leading edge at the angle I
              had picked on the field.
            </p>
            <TechnicalList
              items={[
                { label: 'Contact width', value: '7.5 in (190.5 mm)' },
                { label: 'Print', value: 'PLA · FDM on a Bambu Lab P2S · 2 wall loops · 15% infill' },
                { label: 'Support arms', value: 'Two ⅛ in (3.175 mm) Delrin plates' },
                {
                  label: 'Attachment',
                  value: 'Four M4 screws, two per side, threaded directly into the PLA',
                },
                { label: 'Actuation', value: 'Two servos deploy and stow the mechanism' },
              ]}
            />
            <p>
              I installed the new assembly on PEKKA and tested it with our autonomous routine. I saw no
              further twisting or buckling.
            </p>
            <a className="underline" href={notebook + '#page=147'}>
              Contact piece and arm drawings · pp. 147–148
            </a>
          </div>
        </div>
      </Section>

      <Section
        id="validation"
        title="Did all four balls clear?"
        kicker="Final mechanism · Field observations"
      >
        <div className="grid items-center gap-9 lg:grid-cols-[1.25fr_1fr]">
          <Trials />
          <div className="space-y-4">
            <p>
              I counted a retrieval only if all four balls came out. Even one left in the flower counted as a
              miss.
            </p>
            <p>
              All 15 TeleOp attempts succeeded. In autonomous, we cleared four out of five. I could not tell
              what caused the miss.
            </p>
            <p>
              The 95% figure covers all 20 attempts. Five autonomous runs were too few to tell me how often we
              could count on that reload in a match.
            </p>
          </div>
        </div>
        <Demonstration id="flower" />
      </Section>

      <Section id="autonomous" title="A second load in 30 seconds" kicker="Autonomous · Two-team alliance">
        <p className="max-w-3xl">
          We had 30 seconds to shoot, reload and shoot again. Each time the hive tipped from one stable
          position to the other and the opposite damper touched the frame, our alliance earned 20 points.
        </p>
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Partner opens', 'Our alliance partner launched four pollen balls into the hive.'],
            ['PEKKA fires', 'Our robot launched its four preloaded balls from the opposite side.'],
            ['Reload at the flower', 'The flower-descorer freed another four balls for our intake.'],
            ['Shoot and park', 'PEKKA returned to shoot the second load, then moved to park.'],
          ].map(([step, detail], index) => (
            <li key={step} className="border-t border-white/25 pt-4">
              <h3 className="mb-2 font-medium text-paper">
                <span className="mr-3 text-accentneongreen">{index + 1}</span>
                {step}
              </h3>
              {detail}
            </li>
          ))}
        </ol>
        <p className="max-w-3xl">
          Our alliance managed two tips in those 30 seconds, both in practice and at meets. That earned us{' '}
          <strong className="text-paper">40 alliance points from tips alone</strong>. It took our partner’s
          opening shots, a full reload and a second set of accurate shots from PEKKA. We did not get both tips
          every match.
        </p>
        <p className="text-sm">
          <a className="underline" href="https://ftc-resources.firstinspires.org/ftc/game/manual-10">
            FIRST game manual · §10
          </a>{' '}
          ·{' '}
          <a className="underline" href={notebook + '#page=127'}>
            Earlier routes · p. 127
          </a>
        </p>
      </Section>

      <Section id="shooter" title="The first pollen shooter" kicker="Prototype · September 2026">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <p>
              I compared three wheel and ramp arrangements. I looked at how each guided and compressed the
              ball and how the ramp angle and wheel speed would affect the shot.
            </p>
            <p>
              I laser-cut the side plates from ⅛-inch wood and made a cardboard ramp 3.175 inches wide and
              10.719 inches long. When I spun the wheel with a drill, the ball popped about two feet into the
              air. Once I knew the wheel could grip and launch it, we switched to a motor for scoring tests.
            </p>
            <p>
              In September, Benjamin Sayers and I tuned the proportional and feedforward terms for a target of
              about 1,800 encoder ticks per second. We changed that target on later versions.
            </p>
          </div>
          <Photo id="wood" />
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-medium text-paper">Keeping speed between shots</h3>
            <Photo id="gears" />
            <p>
              We tried using metal gears as weights on the axle. The extra inertia let the wheel store more
              energy at the same speed, so we expected it to slow down less between shots. The tradeoff was a
              longer spin-up at the same torque. Getting back to the original spin-up time would take more
              motor current.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-medium text-paper">Feeding four balls</h3>
            <Photo id="feed" />
            <p>
              I asked Kamer Kazanci to design the mounts. When we installed the shooter, I trimmed the printed
              supports on a band saw and adjusted the height until the motor cleared the frame.
            </p>
            <p>
              The balls rubbed as they left the accumulator, so I helped reshape the shooter entrance. Kamer
              revised the mounts to keep the two openings lined up as we fed four balls through.
            </p>
          </div>
        </div>
      </Section>

      <Section id="compression" title="A wider gap and a lighter axle" kicker="Competition shooter">
        <div className="grid items-center gap-9 md:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-5">
            <p>
              Kamer suggested widening the gap between the wheels and the ramp to squeeze the ball less. I
              suggested taking the extra flywheel weights off the axle. We settled on the new gap together and
              tested both setups on PEKKA.
            </p>
            <Compression />
            <p>
              After we widened the gap and tuned feedforward, the shooter spun up faster without the weights
              and still recovered speed between shots. We left them off.
            </p>
            <a className="underline" href={notebook + '#page=94'}>
              Ramp geometry · p. 94
            </a>
          </div>
          <Photo id="shooter" />
        </div>
        <p className="max-w-3xl">
          The two 4-inch AndyMark compliant wheels grip the ball and drive it along the ramp. The final
          shooter uses a goBILDA Yellow Jacket gearmotor, Kamer’s revised mounts and velocity feedback with
          feedforward.
        </p>
        <Demonstration id="shooter" />
      </Section>

      <Section id="practice" title="90 of 114 practice shots" kicker="Team performance · Five matches">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <PracticeChart />
          <div className="space-y-4">
            <p>
              We used the wider gap and no extra weights for all five practice matches. We took one to four
              shots per visit to the hive, made 78.9% of our shots and recorded 11 tips in 35 visits.
            </p>
            <p>
              Our 24 timed scoring cycles averaged 20.69 seconds and ranged from 11.40 to 38.47 seconds. In
              match 3, the shooter stuck. We timed just two cycles that match, so the average misses much of
              the time we lost.
            </p>
            <p>
              We did not test the earlier shooter under the same conditions, so we cannot tell how much the
              redesign changed our accuracy.
            </p>
          </div>
        </div>
      </Section>

      <Section id="strategy" title="Why we chose pollen" kicker="Competition strategy">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Image
            src="/images/gears-and-spears/team.webp"
            alt="Gears & Spears team members with the robot"
            width={1143}
            height={857}
            sizes="(min-width: 768px) 50vw, 100vw"
          />
          <div className="space-y-4">
            <p>
              Our engineering mentor, Bradley Sayers, helped us weigh whether to build a second mechanism for
              the larger nectar balls. We gave up the ability to collect and score nectar on our own so we
              could spend more time getting pollen from the flower through the intake, storage and shooter.
            </p>
            <p>
              As drive-team coach, I helped our drivers find a shot when defenders blocked the direct route to
              the hive. We used the floor tiles to line up diagonal approaches. When a lane opened for only a
              moment, we fired fewer balls.
            </p>
            <p className="text-paper">
              Team standings · Meet 1, 5th of 7 · Meet 2, 2nd of 8 · Meet 3, 3rd of 8
            </p>
          </div>
        </div>
      </Section>
      <Section id="notebook" title="Engineering notebook and drawings" kicker="August–December 2026">
        <p className="max-w-3xl">
          On page 123, the new joint is still a proposal. I installed it and ran the 20 retrieval tests after
          that entry. Page 127 shows our earlier autonomous routes, before we ran the two-tip sequence.
        </p>
        <a className="inline-flex items-center gap-2 text-accentneongreen hover:underline" href={notebook}>
          <FileText size={18} />
          Full notebook · PDF · 206 pages
        </a>
        <div className="grid gap-x-10 md:grid-cols-2">
          {documents.map(([label, page]) => (
            <a
              key={page}
              href={notebook + '#page=' + page}
              className="flex min-h-14 items-center gap-3 border-b border-white/15 py-3 hover:text-accentneongreen"
            >
              <span className="w-14 shrink-0 font-mono text-xs text-accentneongreen">p. {page}</span>
              {label}
              <ArrowUpRight className="ml-auto shrink-0" size={16} />
            </a>
          ))}
        </div>
      </Section>
      <NextProject href="/projects/arc" />
    </article>
  );
}
