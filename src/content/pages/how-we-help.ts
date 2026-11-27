/**
 * How we help page copy. Source: the approved site concept (November 2026), built from the
 * existing Home "How we help" routes, the Programmes page (MOVE "Piloting now", Beyond the Tills
 * "Register your interest") and Beyond the Tills "Support, not treatment".
 * The women and girls programme has no details yet: the owner will supply them.
 */
export const howWeHelp = {
  meta: {
    title: "How we help | Shirley's Wellbeing CIC",
    description:
      "Talk, connect, be supported and move: the ways Shirley's helps people living with the effects of violence and abuse. We don't investigate, and you never have to describe what happened.",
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
    eyebrow: 'Four ways in',
    heading: 'Start wherever feels right.',
    items: [
      { title: 'TALK', text: 'Small, informal, light-touch conversations with people who understand. Go at your own pace and say as much or as little as you like.', strong: 'Nobody is ever asked to describe what happened.' },
      { title: 'CONNECT', text: "Meet others who've been through something similar, so you're not the only one in the room who gets it. Groups are small and you can just listen." },
      { title: 'BE SUPPORTED', text: 'Help finding the right next step when you need more than we can offer, including specialist domestic abuse services, NHS Talking Therapies and your GP. These are specialist services, not ones we provide.' },
      { title: 'MOVE', text: 'Group movement and accessible fitness, at your own pace and for every fitness level. Regular activity can support wellbeing and help ease anxiety and low mood.', strong: 'For wellbeing, not a replacement for therapy.' },
    ],
  },
  programmes: {
    eyebrow: 'Our programmes',
    heading: 'Structured support, when you want it.',
    items: [
      { status: 'Coming soon', title: 'Support for women and girls', text: 'Programmes designed with and for women and girls affected by violence. Details to follow.', link: { label: 'Register your interest', href: '/lets-talk#get-in-touch' }, hue: 'lilac' },
      { status: 'Register your interest', title: 'Beyond the Tills', text: 'A 12-week wellbeing and recovery programme for people in retail still feeling the effects of violence or abuse at work.', link: { label: 'Retail support', href: '/retail' }, hue: 'sun' },
      { status: 'Piloting now', title: 'MOVE', text: 'Weekly movement sessions with music, for every fitness level. A way to feel better in your body and spend time with people who understand.', link: { label: 'Ask about MOVE', href: '/lets-talk#get-in-touch' }, hue: 'leaf' },
    ],
  },
  boundaries: {
    heading: 'Support, not treatment.',
    are: { label: 'We are', items: ['Wellbeing and recovery support', 'Designed around choice and safety', "Alongside clinical or specialist support where it's needed"] },
    not: { label: "We're not", items: ['An emergency service', 'Therapy or trauma treatment', 'An investigation'] },
  },
};
