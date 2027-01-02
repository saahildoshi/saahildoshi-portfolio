export const chapters = [
  {
    id: 'intro',
    label: 'Introduction',
    start: 0,
    stop: 0,
    photo: '/models/ranch.webp',
    alt: 'Project RANCH design review model',
  },
  {
    id: 'ranch',
    label: 'Project RANCH',
    start: 12,
    stop: 21,
    photo: '/images/nasa-sli/Onsite-Setup-Photo.png',
    alt: 'The team assembling RANCH at the field',
    title: 'Where do you put a 360° camera?',
    text: 'As payload lead, I needed a clear view from the nose of the rocket. We also used that space to adjust the weight for stability.',
    result: '4,274.8 ft',
    note: 'Demonstration flight · Dalzell, SC · 4,300 ft target',
    link: '/projects/nasa-sli',
    action: 'Explore Project RANCH',
  },
  {
    id: 'mount',
    label: 'Camera mount',
    start: 31,
    stop: 33,
    photo: '/images/nasa-sli/NoseCone-RealLife-Image.png',
    alt: 'The nose cone unscrewed from the red camera mount',
    title: 'Inside the nose cone.',
    text: 'The threads let us get to the camera at the field. We kept the mount in place and changed how much plastic we printed inside the cone to adjust the balance.',
    note: 'Camera nose cone · CAD revision 27',
    link: '/projects/nasa-sli#overview',
    action: 'See the hardware',
  },
  {
    id: 'pekka',
    label: 'PEKKA',
    start: 39,
    stop: 51,
    photo: '/images/gears-and-spears/07-flower-descorer.webp',
    alt: 'The replacement flower-descorer installed on PEKKA',
    title: 'Four balls, one loose joint.',
    text: 'At a meet, our robot’s flower-descorer twisted down and caught on the flower. I redesigned the joint and took the replacement back to the field.',
    result: '19 / 20',
    note: 'Field trials in which we cleared all four balls',
    link: '/projects/gears-and-spears',
    action: 'Inside PEKKA',
  },
  {
    id: 'wind',
    label: 'Wind tunnel',
    start: 59,
    stop: 69,
    photo: '/images/uga-airfoil/Cashton&Saahil-Presenting.jpeg',
    alt: 'Presenting our wind tunnel results at UGA',
    title: 'The model picked the right wing.',
    text: 'Then we put the peregrine wing in the tunnel. Its lift-to-drag ratio was about a seventh of what the model predicted.',
    note: 'GOE 265 · 8 m/s · 0° angle of attack',
    link: '/projects/uga-airfoil-research#comparison',
    action: 'Compare all three wings',
  },
  {
    id: 'pores',
    label: 'Microstructures',
    start: 76,
    stop: 88,
    photo: '/images/young-dawgs/ansys-stress.png',
    alt: 'Normal and equivalent stress fields for the same porous specimen in ANSYS',
    title: '412 pores.',
    text: 'My first mesh failed a quality check. I had to fix the triangles without changing the shape of a single pore.',
    note: '1,261,670 elements · One verified loading point at 0.005% compression',
    link: '/projects/young-dawgs#checkpoint',
    action: 'See the ANSYS results',
  },
  {
    id: 'saahil',
    label: 'About me',
    start: 91,
    stop: 97,
    photo: '/images/saahil-doshi.webp',
    alt: 'Saahil Doshi',
    title: 'Saahil Doshi',
    text: 'I’m a senior at Oconee County High School in Georgia. On Tuesday nights you’ll usually find me at Ben Epps Airport with my Civil Air Patrol squadron.',
    link: '/contact',
    action: 'Contact me',
  },
] as const;

export type Motion = {
  progress: number;
  pointer: number;
  draw?: () => void;
  advance?: (dt: number) => boolean;
  callout?: HTMLElement;
};
export const ramp = (x: number, a: number, b: number) => Math.max(0, Math.min(1, (x - a) / (b - a)));
export function ease(x: number, a: number, b: number) {
  const t = ramp(x, a, b);
  return t * t * (3 - 2 * t);
}
