import { Check, X } from 'lucide-react';
import { FigureCard } from '@/components/layout/FigureCard';

const images = {
  entry: [
    '02-flower-entry',
    'PEKKA aligned with the lower opening of a flower. The pollen must clear the green supports.',
  ],
  rod: [
    '03-rod-assembly',
    'Early assembly. The gray contact piece relied on drilled connections to the Delrin rods.',
  ],
  brace: ['04-reinforcement-prototypes', 'Two of my printed reinforcements for the earlier assembly.'],
  rollers: ['05-outer-rollers', 'The blue outer rollers gave the mechanism rolling contact at the flower.'],
  fit: [
    '06-flower-descorer-fit-check',
    'Checking clearance between the printed part and the flower at the field.',
  ],
  final: [
    '07-flower-descorer',
    'Installed flower-descorer. Two black Delrin arms carry the yellow one-piece print just ahead of the intake.',
  ],
  wood: ['09-first-shooter', 'My first shooter used laser-cut wooden side plates and a cardboard ramp.'],
  gears: [
    '10-gear-weights',
    'Experimental gear weights on the axle. They added inertia without driving another gear.',
  ],
  feed: [
    '11-mount-and-feed',
    'The shooter entrance during integration. The feed path had to align with the wheel and ramp.',
  ],
  shooter: [
    '12-two-wheel-shooter',
    'Competition shooter viewed from the rear. The two compliant wheels remained after we removed the extra masses.',
  ],
} as const;

export function Photo({ id }: { id: keyof typeof images }) {
  const [file, caption] = images[id];
  const portrait = ['brace', 'fit', 'final', 'gears', 'shooter'].includes(id);
  return (
    <FigureCard
      ratio={portrait ? '3/4' : '4/3'}
      src={`/images/gears-and-spears/${file}.webp`}
      fit="contain"
      caption={caption}
      sizes="(min-width: 1024px) 480px, (min-width:768px) 45vw, 100vw"
    />
  );
}

export function Trials() {
  return (
    <figure className="border-y border-white/20 py-6">
      <figcaption className="mb-6 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <strong className="text-6xl font-medium tracking-tight text-accentneongreen">95%</strong>
        <span className="text-xl text-paper">19 of 20 complete clearances</span>
      </figcaption>
      {(
        [
          ['Autonomous', 4, 5],
          ['TeleOp', 15, 15],
        ] as const
      ).map(([mode, made, total]) => (
        <div key={mode} className="mb-5">
          <p className="flex justify-between gap-2 text-sm text-paper">
            <span>{mode}</span>
            <span className="tabular-nums">
              {made}/{total} · {((100 * made) / total).toFixed(1)}%
            </span>
          </p>
          <div
            aria-hidden="true"
            className="mt-2 grid grid-cols-5 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))]"
          >
            {Array.from({ length: total }, (_, i) =>
              i < made ? (
                <span key={i} className="grid h-7 place-items-center bg-cyan-200/15 text-cyan-200">
                  <Check size={16} />
                </span>
              ) : (
                <span
                  key={i}
                  className="grid h-7 place-items-center border border-accentneongreen text-accentneongreen"
                >
                  <X size={16} />
                </span>
              ),
            )}
          </div>
        </div>
      ))}
      <p className="text-sm leading-6 text-white/70">
        Checks show all four balls cleared. The cross marks an incomplete clearance. Symbols are grouped by
        outcome, independent of trial order.
      </p>
    </figure>
  );
}

export function Compression() {
  return (
    <div className="border-y border-white/15 py-5">
      <table className="w-full table-fixed text-left text-sm tabular-nums sm:text-base">
        <caption className="pb-3 text-left text-lg font-medium text-paper">Shooter geometry</caption>
        <thead className="text-accentneongreen">
          <tr>
            <th className="w-[44%]" scope="col">
              Parameter
            </th>
            <th scope="col">Earlier</th>
            <th scope="col">Revised</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Pollen diameter', '2.800 in', '2.800 in'],
            ['Wheel-to-ramp gap', '2.479 in', '2.650 in'],
            ['Nominal compression', '0.321 in', '0.150 in'],
            ['Extra masses', 'Present', 'Removed'],
          ].map(([name, before, after]) => (
            <tr key={name} className="border-t border-white/10">
              <th className="py-3 pr-2 font-normal text-paper" scope="row">
                {name}
              </th>
              <td>{before}</td>
              <td>{after}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-sm leading-6">
        Nominal compression is ball diameter minus gap. The 0.171 in decrease divided by 0.321 in gives{' '}
        <strong className="text-paper">53.3%</strong>. This describes geometry alone. We did not measure a
        corresponding change in force or electrical power.
      </p>
    </div>
  );
}

type Clip = { src: string; poster: string; caption: string; captions: string };
const demonstrations: Partial<Record<'flower' | 'shooter', Clip>> = {};

export function Demonstration({ id }: { id: keyof typeof demonstrations }) {
  const clip = demonstrations[id];
  if (!clip) return null;
  return (
    <figure>
      <video
        className="aspect-video w-full bg-black object-contain"
        controls
        playsInline
        preload="none"
        src={clip.src}
        poster={clip.poster}
        aria-label={clip.caption}
      >
        <track kind="captions" src={clip.captions} srcLang="en" label="English" default />
      </video>
      <figcaption className="mt-2 text-sm">{clip.caption}</figcaption>
    </figure>
  );
}
