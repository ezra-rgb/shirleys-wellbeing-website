/**
 * How we help page copy. Source: the approved site concept (November 2026), built from the
 * existing Home "How we help" routes, the Programmes page (MOVE "Piloting now", Beyond the Tills
 * "Register your interest") and Beyond the Tills "Support, not treatment".
 * The women and girls programme has no details yet: the owner will supply them.
 * December 2026: the ways in became one journey (TALK, CONNECT, MOVE, BE SUPPORTED), per the
 * Business Plan 2027 to 2032. The steps are in shared.ts (journey), shared with Home.
 */
export const howWeHelp = {
  meta: {
    title: "How we help | Shirley's Wellbeing CIC",
    description:
      "Talk, connect, move and be supported: the ways Shirley's helps people living with the effects of violence and abuse. We don't investigate, and you never have to describe what happened.",
  },
  hero: {
    eyebrow: 'How we help',
    title: 'What happens afterwards matters.',
    lead:
      "We don't investigate or decide who was to blame. We focus on you: how you're feeling, what's changed, and what might help you feel steady again. There's more than one way in, and you choose what suits you.",
    primaryCta: { label: 'Talk to us', href: '/lets-talk' },
    secondaryCta: { label: 'Our programmes', href: '#programmes' },
  },
  routes: {
    eyebrow: 'One journey',
    heading: 'Start wherever feels right.',
  },
  programmes: {
    eyebrow: 'Our programmes',
    heading: 'Structured support, when you want it.',
    items: [
      { status: 'Coming soon', title: 'Support for women and girls', text: 'Programmes designed with and for women and girls affected by violence. Details to follow.', link: { label: 'Register your interest', href: '/lets-talk#get-in-touch' }, hue: 'lilac' },
      { status: 'Register your interest', title: 'Beyond the Tills', text: 'A 12-week course, in person and online, for shop-floor staff and supervisors living with the effects of abuse, threats or violence at work. Managers have their own sessions, and owners can have one-to-one support.', link: { label: 'Retail support', href: '/retail' }, hue: 'sun' },
      { status: 'Piloting now', title: 'MOVE', text: 'Weekly movement sessions with music, for every fitness level. A way to feel better in your body and spend time with people who understand.', link: { label: 'Ask about MOVE', href: '/lets-talk#get-in-touch' }, hue: 'leaf' },
    ],
  },
  boundaries: {
    heading: 'Support, not treatment.',
    are: { label: 'We are', items: ['Wellbeing and recovery support', 'Designed around choice and safety', "Alongside clinical or specialist support where it's needed"] },
    // TODO when SHOW_THERAPY is turned on: reword "Therapy or trauma treatment" (see src/config/flags.ts).
    not: { label: "We're not", items: ['An emergency service', 'Therapy or trauma treatment', 'An investigation'] },
  },
};
