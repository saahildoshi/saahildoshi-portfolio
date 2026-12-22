'use client';

import Image from 'next/image';
import { useState } from 'react';

const photos = [
  {
    title: 'Nose cone',
    file: 'NoseCone-RealLife-Image.png',
    alt: 'The threaded end of the red payload section beside the unscrewed nose cone',
    caption: 'With the nose cone off, you can see the threads that join it to the payload section.',
  },
  {
    title: 'Assembly',
    file: 'Onsite-Setup-Photo.png',
    alt: 'The RANCH team checking the rocket together at a field table',
    caption: 'Our team getting RANCH ready to fly.',
  },
  {
    title: 'Launch day',
    file: 'Rocket-Being-Carried-To-Pad-Picture.png',
    alt: 'Two teammates carrying the assembled red rocket across the field',
    caption: 'Taking the assembled rocket out to the launch rail.',
  },
];

export function RanchPhotos() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  return (
    <figure className="min-w-0">
      <div className="relative aspect-[2/1] overflow-hidden bg-[#101416]">
        <Image
          src={'/images/nasa-sli/' + photo.file}
          alt={photo.alt}
          sizes="(min-width: 1280px) 710px, (min-width: 1024px) 58vw, 100vw"
          fill
          className="object-contain"
        />
      </div>
      <div
        role="group"
        aria-label="Project RANCH photos"
        className="flex items-center gap-5 border-b border-white/15 sm:gap-8"
      >
        {photos.map(({ title }, i) => (
          <button
            key={title}
            type="button"
            aria-pressed={index === i}
            className="min-h-12 border-b-2 border-transparent text-sm text-white/75 hover:text-white aria-pressed:border-accentneongreen aria-pressed:text-accentneongreen"
            onClick={() => setIndex(i)}
          >
            {title}
          </button>
        ))}
      </div>
      <figcaption aria-live="polite" className="mt-3 min-h-12 text-sm leading-6">
        {photo.caption}
      </figcaption>
    </figure>
  );
}
