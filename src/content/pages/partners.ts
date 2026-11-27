/**
 * Partners page copy. Built from the V2 employer section, About "What we are" and the Copy Pack
 * audiences, broadened in the approved site concept (November 2026).
 * Partner logos (People of the Pavements, The Quiet Orbit) are in src/config/partners.ts and were
 * approved by the owner on 27 November 2026. No partnership outcomes are claimed.
 */
export const partners = {
  meta: {
    title: "Partner with us | Shirley's Wellbeing CIC",
    description:
      "For employers, community organisations and funders. Cameras and guards deter incidents; they don't help the person afterwards. Shirley's works alongside your existing support.",
  },
  band: { heading: 'Working with' },
  hero: {
    eyebrow: 'For employers and partners',
    title: 'Your team carries what happens to them.',
    lead:
      "Cameras and guards deter incidents. They don't help the person afterwards. We work alongside your existing support, with managers as well as staff, and we measure what changes.",
    primaryCta: { label: 'Start a conversation', href: '/lets-talk#employers' },
    secondaryCta: { label: 'See our programmes', href: '/how-we-help#programmes' },
  },
  offer: {
    heading: 'What we offer',
    items: [
      { title: 'Alongside your support', text: 'A partner to employers, alongside the support you already offer. We aim to complement it, not duplicate it.' },
      { title: 'Managers as well as staff', text: 'Support for managers and supervisors, who are often both targets and the people expected to help. Beyond the Tills has a separate group for managers, and one-to-one support for shop owners and managers.', link: { label: 'About Beyond the Tills', href: '/retail' } },
      { title: 'A route to specialist help', text: 'When someone needs more, we help them find it, including specialist domestic abuse services, NHS Talking Therapies and their GP.' },
      { title: 'Measured honestly', text: "We track wellbeing, confidence and help-seeking before and after, and we'll publish what we find." },
    ],
  },
  ways: {
    heading: 'Ways to work together',
    confidentiality: "We don't tell an employer what someone shares, or whether they're taking part, unless they agree. Employers get confidentiality about their business too.",
    items: ['Referrals', 'Commissioned programmes', 'Venues', 'Sponsorship'],
  },
  who: {
    heading: "Who we'd like to hear from",
    items: [
      { title: 'Retailers and employers', text: 'Organisations interested in referrals, commissioned programmes, consultation or support for managers and staff.' },
      { title: 'Community and professional partners', text: 'Organisations interested in collaboration, referral pathways, specialist support or community activity, including services for women and girls affected by violence.' },
      { title: 'Funders and sponsors', text: 'Organisations interested in supporting pilots, community access, programmes or venues.', link: { label: 'About sponsoring', href: '/sponsors' } },
    ],
  },
  boundary: {
    heading: 'What we are not',
    text: "We are not investigators. We don't look into incidents or decide who was to blame, and we never ask anyone to relive what happened.",
  },
};
