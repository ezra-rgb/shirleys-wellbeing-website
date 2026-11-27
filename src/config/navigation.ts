/**
 * Primary navigation: five pages, "Talk to us" is the prominent CTA.
 * Stories and Get Involved still exist as routes but are not promoted here
 * until genuine content exists.
 */
export type NavItem = { label: string; href: string; isAnchor?: boolean };

export const primaryNav: NavItem[] = [
  { label: 'Who we support', href: '/who-we-support' },
  { label: 'How we help', href: '/how-we-help' },
  { label: 'Retail', href: '/retail' },
  { label: 'About', href: '/about' },
  { label: 'Partners', href: '/partners' },
];

export const primaryCta = { label: 'Talk to us', href: '/lets-talk' };

export const legalNav: NavItem[] = [
  { label: 'Staying safe online', href: '/staying-safe-online' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Safeguarding', href: '/safeguarding' },
  { label: 'Accessibility', href: '/accessibility' },
];
