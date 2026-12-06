/**
 * Programmes page copy. Programme text is from the V2 design (home.pdf); statuses
 * ("Register your interest", "Piloting now") are awaiting confirmation, see docs/CONTENT-DEPENDENCIES.md.
 */
export const programmes = {
  meta: {
    title: "Programmes | Shirley's Wellbeing CIC",
    description:
      "Beyond the Tills and MOVE: programmes for people affected by violence and abuse, including people in retail. Nobody is ever asked to describe what happened.",
  },
  hero: {
    eyebrow: 'Programmes',
    title: 'Our programmes',
    lead:
      'Programmes for people living with the effects of violence and abuse, including at work. You decide how much to share, and nobody is ever asked to describe what happened.',
  },
  items: [
    {
      id: 'programme-beyond-the-tills',
      photo: 'programme-beyond-the-tills' as const,
      art: 'beyond-the-tills' as const,
      status: 'Register your interest',
      title: 'Beyond the Tills',
      text: "A 12-week course for shop-floor staff and supervisors living with the effects of abuse, threats or violence at work. It runs in person and online. Eight weeks of group support and one-to-one check-ins lead into four weekly one-hour fitness sessions. Managers have their own sessions, and owners can have one-to-one support. You do not have to tell us what happened.",
      cta: { label: 'Find out about Beyond the Tills', hidden: '', href: '/beyond-the-tills' },
    },
    {
      id: 'programme-move',
      photo: 'programme-move' as const,
      art: 'move' as const,
      status: 'Piloting now',
      title: 'MOVE',
      text: "Weekly movement sessions with music, for every fitness level. A way to feel better in your body and spend time with people who understand. MOVE is where Shirley's began. It's for wellbeing, not a replacement for therapy.",
      cta: { label: 'Ask about the next session', hidden: 'of MOVE', href: '/lets-talk#get-in-touch' },
    },
  ],
  closing: {
    heading: 'Need more than a programme can offer?',
    text: 'We can help you find specialist support, including NHS Talking Therapies, your GP and Retail Trust.',
    cta: { label: 'See other support', href: '/lets-talk#other-support' },
  },
};
