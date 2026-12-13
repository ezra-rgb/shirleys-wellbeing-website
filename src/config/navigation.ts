import { SHOW_PARTNERS } from './flags';

/**
 * Primary navigation. "Talk to us" is the prominent CTA.
 * Partners shows only when SHOW_PARTNERS is true in src/config/flags.ts.
 * Stories and Get Involved still exist as routes but are not promoted here
 * until genuine content exists.
 */
export type NavItem = { label: string; href: string; isAnchor?: boolean };

const allNav: (NavItem & { partners?: boolean })[] = [
  { label: 'Who we support', href: '/who-we-support' },
  { label: 'We come to you', href: '/#we-come-to-you', isAnchor: true },
  { label: 'How we help', href: '/how-we-help' },
  { label: 'Retail', href: '/retail' },
  { label: 'About', href: '/about' },
  { label: 'Partners', href: '/partners', partners: true },
];

export const primaryNav: NavItem[] = allNav.filter((item) => SHOW_PARTNERS || !item.partners);

export const primaryCta = { label: 'Talk to us', href: '/lets-talk' };

export const legalNav: NavItem[] = [
  { label: 'Staying safe online', href: '/staying-safe-online' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Safeguarding', href: '/safeguarding' },
  { label: 'Safeguarding policy', href: '/safeguarding-policy' },
  { label: 'Raise a concern', href: '/safeguarding#raise-a-concern' },
  { label: 'Accessibility', href: '/accessibility' },
];
