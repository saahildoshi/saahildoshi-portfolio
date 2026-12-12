'use client';
import { useState } from 'react';

const practice = [
  { made: 29, attempts: 32 },
  { made: 21, attempts: 23 },
  { made: 7, attempts: 12 },
  { made: 17, attempts: 22 },
  { made: 16, attempts: 25 },
];

const observations = [
  'Autonomous ran successfully. We tipped the hive four times in nine visits.',
  'A collision prevented autonomous parking. We still made 21 of 23 attempts.',
  'The shooter stuck. We reached the hive just four times, our fewest visits.',
  'A clog interrupted autonomous play. We made 17 shots across seven visits.',
  'We started on the blue side, down-side position, and tipped the hive once.',
];

export function PracticeChart() {
  const [run, setRun] = useState(2);
  return (
    <figure className="border border-white/15 bg-surface p-4 sm:p-7">
      <figcaption className="mb-6 flex justify-between gap-3 font-mono text-xs text-white/75">
        <span>Practice run</span>
        <span>Made / attempted</span>
      </figcaption>
      {practice.map(({ made, attempts }, index) => {
        const percent = ((100 * made) / attempts).toFixed(1);
        return (
          <button
            key={index}
            aria-pressed={run === index}
            onClick={() => setRun(index)}
            className="my-1 grid w-full min-h-11 grid-cols-[2.6rem_1fr_3.6rem_2.8rem] hover:bg-white/5 aria-pressed:bg-white/10 items-center gap-2 font-mono text-xs text-white"
          >
            <span>Run {index + 1}</span>
            <span aria-hidden className="h-3 bg-white/10">
              <span className="block h-full bg-accentneongreen" style={{ width: percent + '%' }} />
            </span>
            <span className="text-right">
              {made} / {attempts}
            </span>
            <span className="text-right">{percent}%</span>
          </button>
        );
      })}
      <p aria-live="polite" className="mt-4 min-h-20 border-l-2 border-cyan-300 pl-4 text-sm text-white">
        Run {run + 1} · {observations[run]}
      </p>
      <a
        className="mt-4 inline-block text-sm text-accentneongreen hover:underline"
        href="/gears-and-spears-notebook.pdf#page=128"
      >
        Practice log · pp. 128–129 ↗
      </a>
    </figure>
  );
}
