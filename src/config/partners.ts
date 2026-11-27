/**
 * Partner logos, shown in the scrolling band at the top of /partners.
 * To add one: put the logo in src/assets/sponsors and add an entry here.
 * Logos are light-on-dark artwork, so they sit on black tiles.
 * Sources: People of the Pavements logo from peopleofthepavements.co.uk (logo-compact.png),
 * The Quiet Orbit logo as used on /sponsors. Permission to show both granted by the owner,
 * 27 November 2026.
 */
import type { ImageMetadata } from 'astro';
import peopleOfThePavements from '../assets/sponsors/people-of-the-pavements.png';
import quietOrbit from '../assets/sponsors/the-quiet-orbit.png';

export type LogoItem = { name: string; logo: ImageMetadata; href: string };

export const partnerLogos: LogoItem[] = [
  { name: 'People of the Pavements', logo: peopleOfThePavements, href: 'https://peopleofthepavements.co.uk' },
  { name: 'The Quiet Orbit', logo: quietOrbit, href: 'https://thequietorbit.uk' },
];
