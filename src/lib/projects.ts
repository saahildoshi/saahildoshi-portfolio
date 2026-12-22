import type { Route } from 'next';

export const categories = ['All', 'Rocketry', 'Robotics', 'Research', 'Leadership'] as const;
type Category = Exclude<(typeof categories)[number], 'All'>;
type Project = {
  category: Category;
  title: string;
  href: Route;
  summary: string;
  timeline: string;
  discipline: string;
  role: string;
  result: string;
  image: string;
  imageClassName?: string;
};
export const PROJECTS: Project[] = [
  {
    category: 'Rocketry',
    title: 'Project RANCH',
    href: '/projects/nasa-sli',
    summary:
      'I led the payload team. Our removable nose cone held the 360° camera and gave us a way to adjust the rocket’s balance.',
    timeline: '2024–2025',
    discipline: 'Launch systems',
    role: 'Payload Team Lead',
    result: 'Dalzell demonstration · 4,274.8 ft',
    image: '/images/nasa-sli/Onsite-Setup-Photo.png',
  },
  {
    category: 'Robotics',
    title: 'Gears & Spears',
    href: '/projects/gears-and-spears',
    summary:
      'I replaced a joint that came loose at a meet. The new flower-descorer cleared all four balls in 19 of 20 trials without twisting or buckling.',
    timeline: 'BIOBUZZ 2026–2027',
    discipline: 'Competition robotics',
    role: 'Flower-descorer · Shooter · Drive-team coach',
    result: '95% observed retrieval success',
    image: '/images/gears-and-spears/01-robot-overview.webp',
  },
  {
    category: 'Research',
    title: 'Inside a porous material',
    href: '/projects/young-dawgs',
    summary:
      'The smallest angle in my mesh was 8.28°. I needed at least 10° and had to keep every pore in place.',
    timeline: '2026–present',
    discipline: 'Computational mechanics',
    role: 'Research intern',
    result: '412 pores · One simulated load',
    image: '/images/young-dawgs/ansys-displacement.png',
    imageClassName: 'object-contain pb-14 pt-3 px-3 brightness-90',
  },
  {
    category: 'Research',
    title: 'Airfoils in the wind tunnel',
    href: '/projects/uga-airfoil-research',
    summary:
      'The model ranked our three wings in the right order. For the peregrine wing, it predicted seven times the lift-to-drag ratio we measured.',
    timeline: 'Summer 2024',
    discipline: 'Aerodynamics research',
    role: 'Research intern',
    result: 'AIAA Region II · 1st in high school',
    image: '/images/uga-airfoil/Cashton&Saahil-Presenting.jpeg',
  },
  {
    category: 'Rocketry',
    title: 'American Rocketry Challenge',
    href: '/projects/arc',
    summary:
      'Between rounds at nationals, the target dropped 50 feet. I designed the nose cone so we could adjust the ballast at the field.',
    timeline: '2024 finals · 2026 airbrake',
    discipline: 'Flight optimization',
    role: 'Co-Captain',
    result: '23rd overall at the 2024 national finals',
    image: '/images/arc/Capitol-Hill-Rocket-Team-Picture-350x260.png',
  },
  {
    category: 'Research',
    title: 'ERAS2 ionic aircraft',
    href: '/projects/eras2',
    summary:
      'When a mount broke, I documented the failure and helped redesign how the engine attached to the wing.',
    timeline: '2025',
    discipline: 'Experimental propulsion',
    role: 'Engine subteam',
    result: '24 gf total thrust',
    image: '/images/eras2/Plane-on-Launcher.jpeg',
  },
  {
    category: 'Leadership',
    title: 'Civil Air Patrol',
    href: '/projects/civil-air-patrol',
    summary: 'I work with our cadet staff to plan three hours of training every Tuesday at Ben Epps Airport.',
    timeline: 'Ongoing',
    discipline: 'Leadership',
    role: 'Cadet Colonel · Commander',
    result: 'Spaatz Award',
    image: '/images/cap/Saahil-CAP-Cadet-Colonel.jpeg',
    imageClassName:
      'object-cover object-top motion-safe:transition motion-safe:duration-700 motion-safe:group-hover:scale-[1.02]',
  },
  {
    category: 'Rocketry',
    title: 'BEAMS research rocket',
    href: '/projects/level1',
    summary:
      'I designed the layout for 132 germinated bean samples. The payload bay had to widen, but we kept the same booster.',
    timeline: 'Ongoing',
    discipline: 'Research rocketry',
    role: 'BEAMS mission lead',
    result: 'NAR Level 1 in progress',
    image: '/images/level1/IMG_6786.jpeg',
  },
  {
    category: 'Leadership',
    title: 'Governor’s Honors Program',
    href: '/projects/ghp-mechanical-aero',
    summary:
      'My summer engineering classes ranged from finding the notes in a French horn recording to building an aircraft engine.',
    timeline: '2025',
    discipline: 'Advanced study',
    role: 'Engineering scholar',
    result: 'Summer 2025 · Four weeks in residence',
    image: '/images/ghp/Full-GHP-Engineering(Including-Other-Concentrations).jpeg',
  },
];
