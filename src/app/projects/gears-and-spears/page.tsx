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
            At a meet, the leading edge of our flower-descorer caught on the base of a flower. Our robot
            missed the four-ball reload it needed for its next shots. I redesigned the joint that let the
            contact piece twist, built the replacement and tested it on the field.
          </p>
          <p className="mt-4 text-white/75">
            I also designed and built our original pollen shooter, helped redesign it and coached the drive
            team.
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
              In BIOBUZZ, flowers hold small balls called pollen. Our flower-descorer reaches into the lower
              opening to free them. Rollers draw them into storage, and the shooter sends them into a cell of
              the tilting target, the hive.
            </p>
            <p>
              Benjamin Sayers developed the original flower-descorer concept. I took over the redesign, drew
              my parts in CAD and handled fabrication, installation and field testing. The rest of the robot
              was a team build.
            </p>
            <p className="text-sm leading-6 text-white/65">
              Select a subsystem to highlight it. The simplified team model shows the one-piece contact
              geometry and two-wheel shooter. Colors identify assemblies. The photos below show the installed
              parts.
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
              The mechanism had to enter the flower low, clear four balls and fold back above the intake.
              During TeleOp, the driver-controlled period, we could adjust a poor approach. During autonomous
              operation the robot had to complete the same movement on its own.
            </p>
            <p>
              On entry, the support buckled and the contact piece twisted downward. Once the leading edge hit
              the base, advancing the robot could no longer clear the pollen. I investigated both the angle of
              contact and the stiffness of the attachment.
            </p>
          </div>
        </div>
        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-medium text-paper">A stiffer support still left a loose joint</h3>
            <p>
              I tried different entry angles at the flower and chose the one that cleared pollen most
              consistently by observation. I printed reinforcements and added rollers outside the Delrin rods
              so the mechanism could roll along the flower during contact.
            </p>
            <p>
              Entry improved, but the contact piece still rotated and came loose during competition. I found
              it difficult to drill the rod accurately and secure the attachment. Another brace would have
              left that joint in place.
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
              I designed and printed a single contact piece that spans two Delrin arms. I fastened it directly
              to the arms with two spaced screws on each side. The spacing constrains rotation and keeps the
              leading edge at the angle I selected during testing.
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
              I installed the assembly on PEKKA and tested it with the team’s autonomous routine. I saw no
              further twisting or buckling during those tests.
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
              I counted a success only when the flower-descorer completely cleared all four pollen balls. A
              partial clearance counted as a failed attempt.
            </p>
            <p>
              All 15 driver-controlled attempts succeeded. Four of five autonomous attempts succeeded. The
              cause of the single miss is unknown.
            </p>
            <p>
              These results describe this set of 20 trials. Five autonomous attempts leave considerable
              uncertainty about repeatability across matches.
            </p>
          </div>
        </div>
        <Demonstration id="flower" />
      </Section>

      <Section id="autonomous" title="A second load in 30 seconds" kicker="Autonomous · Two-team alliance">
        <p className="max-w-3xl">
          A hive tip scores when the hive changes stable positions and the opposite damper contacts the frame.
          Each qualifying tip earns the alliance 20 points. This was our two-tip sequence with a partner who
          could deliver the opening load.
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
          Our alliance achieved two tips in practice and competition, worth{' '}
          <strong className="text-paper">40 alliance points from tips alone</strong>. We needed our partner’s
          opening shots, a complete reload and successful shooting. We did not achieve this every match.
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
              I compared three wheel and ramp arrangements, looking at how each guided the ball, how much it
              squeezed the ball and how the exit angle and wheel speed would affect launch.
            </p>
            <p>
              I laser-cut the side plates from ⅛-inch wood and made a cardboard ramp 3.175 inches wide and
              10.719 inches long. With a drill turning the wheel, the prototype launched a ball about two feet
              upward. That showed the wheel could grip and release the ball. We moved to a motor for scoring
              tests.
            </p>
            <p>
              Benjamin Sayers and I adjusted proportional feedback and feedforward toward about 1,800 encoder
              ticks per second in September. The target changed as the shooter evolved.
            </p>
          </div>
          <Photo id="wood" />
        </div>
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="text-2xl font-medium text-paper">Keeping speed between shots</h3>
            <Photo id="gears" />
            <p>
              We added metal gears to the axle as weights. At a given speed, more rotational inertia stores
              more energy, which can limit the speed drop as a ball passes. With the same motor torque, the
              heavier assembly takes longer to accelerate. Matching the old spin-up time would require more
              torque and motor current. We tested whether the extra inertia was worth the delay.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-medium text-paper">Feeding four balls</h3>
            <Photo id="feed" />
            <p>
              I handed mount design to Kamer Kazanci. During installation I trimmed printed supports on the
              band saw, adjusted the height so the motor cleared the frame and helped reshape the entrance to
              reduce rubbing as balls left the accumulator.
            </p>
            <p>
              We had to align the feed path and keep the mount rigid through a four-ball load. Kamer revised
              the mounts as we tested the fit.
            </p>
          </div>
        </div>
      </Section>

      <Section id="compression" title="A wider gap and a lighter axle" kicker="Competition shooter">
        <div className="grid items-center gap-9 md:grid-cols-[1.15fr_.85fr]">
          <div className="space-y-5">
            <p>
              Kamer proposed reducing ball compression. I proposed removing the extra flywheel masses. We
              chose the new geometry together and tested it on the robot.
            </p>
            <Compression />
            <p>
              After widening the gap and tuning feedforward, we tried the shooter with and without the
              weights. It reached operating speed sooner without them, and the tuned velocity control
              recovered well enough for successive shots. We left the weights off.
            </p>
            <a className="underline" href={notebook + '#page=94'}>
              Ramp geometry · p. 94
            </a>
          </div>
          <Photo id="shooter" />
        </div>
        <p className="max-w-3xl">
          The final assembly uses two 4-inch AndyMark compliant wheels, a goBILDA Yellow Jacket gearmotor,
          revised mounts and velocity feedback with feedforward. The wheels grip the pollen. The separate
          experimental weights are absent.
        </p>
        <Demonstration id="shooter" />
      </Section>

      <Section id="practice" title="90 of 114 practice shots" kicker="Team performance · Five matches">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <PracticeChart />
          <div className="space-y-4">
            <p>
              We made 78.9% of our shots with the reduced-compression shooter and no additional flywheel
              masses. A single visit to the hive could include one to four shots. Across 35 visits we recorded
              11 hive tips.
            </p>
            <p>
              We timed 24 scoring cycles, averaging 20.69 seconds per cycle. Times ranged from 11.40 to 38.47
              seconds. In match 3 the shooter stuck, so the two timed cycles do not capture the full delay.
            </p>
            <p>
              These are team practice results. We did not run a matched baseline that would isolate the
              redesign’s effect on accuracy.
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
              With guidance from our engineering mentor, Bradley Sayers, we discussed whether to build a
              mechanism for the larger nectar balls. We chose pollen. That gave us more time for the
              flower-descorer, intake, storage, transfer and shooter, at the cost of independent nectar
              collection and scoring.
            </p>
            <p>
              As drive-team coach, I helped the drivers adapt when defenders blocked the direct lane. We used
              floor tiles to line up diagonal approaches and fired smaller batches when a lane opened briefly.
            </p>
            <p className="text-paper">
              Team standings · Meet 1, 5th of 7 · Meet 2, 2nd of 8 · Meet 3, 3rd of 8
            </p>
          </div>
        </div>
      </Section>
      <Section id="future" title="Could we shoot while moving?" kicker="Future work">
        <p className="max-w-3xl">
          PEKKA has a fixed shooter. I would like to test a turret that can aim independently of the chassis.
          I would first measure the delay between feeding and release, then account for robot velocity and
          ball flight time when aiming at the hive. Backlash and the turret’s rotational inertia would limit
          how quickly it could track the target.
        </p>
      </Section>
      <Section id="notebook" title="Engineering notebook and drawings" kicker="August–December 2026">
        <p className="max-w-3xl">
          The original notebook preserves the design as it developed. Page 123 records the loose joint and the
          proposed fix. The installed part, the 20 clearance trials and the later two-tip routine above
          document what followed that entry.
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
    </article>
  );
}
