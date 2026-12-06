/**
 * Retail page copy: the retail strand under the wider mission. Source: the approved site concept
 * (November 2026), condensed from the Beyond the Tills page (confirmed 26 October 2026) and the
 * former Home problem section.
 * December 2026: updated to the new course format (Business Plan 2027 to 2032): 12 weeks, in person
 * and online; 8 weeks of group support and one-to-one check-ins, then four weekly one-hour fitness
 * sessions. Shop-floor staff and supervisors together, managers have their own sessions, owners can
 * have one-to-one support.
 * Figures checked 7 October 2026; see docs/CONTENT-DEPENDENCIES.md.
 */
const talk = '/lets-talk#get-in-touch';

export const retail = {
  meta: {
    title: "Retail | Shirley's Wellbeing CIC",
    description:
      'Support for people in retail affected by violence and abuse at work, including Beyond the Tills, our 12-week wellbeing and recovery programme for staff, managers and owners. You do not have to tell us what happened.',
  },
  hero: {
    eyebrow: 'Violence at work · Retail',
    title: 'Abuse is not part of the job.',
    lead: 'It usually starts with something staff are expected to do: stopping a theft, asking for ID, refusing a sale. Most of it never reaches a police officer, and much of it is never reported at all. We support the person afterwards.',
    primaryCta: { label: 'Register your interest', href: talk },
    secondaryCta: { label: 'About Beyond the Tills', href: '#beyond-the-tills' },
  },
  stats: {
    heading: "Abuse doesn't end when the incident does.",
    items: [
      { figure: '1,600', text: 'incidents of violence and abuse against UK retail staff every day, about 3.5 times the 455 a day before the pandemic (2019/20).', source: 'BRC Crime Survey 2026 (2024/25 data)', href: 'https://brc.org.uk/news-and-events/news/corporate-affairs/2026/ungated/hard-won-progress-on-crime-but-job-far-from-done/', hue: 'sun' },
      { figure: '2 in 5', text: 'shopworkers say violence, threats and abuse cause them anxiety at work.', source: '(USDAW survey of 7,752 members)', href: 'https://www.usdaw.org.uk/latest-news/nearly-a-third-of-shopworkers-are-thinking-of-quitting-because-of-violence-threats-and-abuse-an-usdaw-survey-finds/', hue: 'coral' },
      { figure: '71%', text: 'of the retail workers we surveyed were offered no support afterwards.', source: "(Shirley's Wellbeing survey of 42 retail workers, 2026)", hue: 'sky' },
    ],
  },
  ways: {
    eyebrow: 'Beyond the Tills · Register your interest',
    heading: 'A 12-week programme. Three ways in.',
    lead: 'For people in retail living with the effects of abuse, threats or violence at work. In person and online, so you can join from home, after a shift or on a break. Nobody is ever in the same group as their own line manager.',
    items: [
      { tag: 'Group', title: 'Staff and supervisors', text: 'For shop-floor staff and supervisors. Eight weeks of group support and one-to-one check-ins, then four weekly one-hour fitness sessions.', hue: 'coral' },
      { tag: 'Their own sessions', title: 'Managers', text: 'For managers dealing with their own experiences while supporting their team. Managers have their own sessions, so you can speak openly.', hue: 'sky' },
      { tag: 'One to one', title: 'Owners', text: 'For owners whose staff have experienced violence or abuse. The same 12 weeks, personally, at times that fit around running a business.', hue: 'leaf' },
    ],
    more: { label: 'Full programme details', href: '/beyond-the-tills' },
  },
  weeks: {
    heading: 'What happens over 12 weeks.',
    lead: 'Eight weeks of group support and one-to-one check-ins lead into four weekly one-hour fitness sessions. You never have to share your incident.',
    cards: [
      { title: 'Group support', text: 'Eight weeks of group sessions, in person or online. Practical workshops and made-up scenarios build confidence. Nobody has to take a turn.', hue: 'coral' },
      { title: 'One-to-one check-ins', text: 'Individual check-ins alongside the group weeks. Support, not therapy.', hue: 'sky' },
      { title: 'Fitness', text: 'Four weekly one-hour fitness sessions after the group weeks. Step out or slow down at any time.', hue: 'lilac' },
      { title: 'Your crisis pack', text: 'A personal set of practical tools, built up over the 12 weeks, for when things feel difficult.', hue: 'sun' },
    ],
    phases: [
      { weeks: 'Weeks 1–8', title: 'Group support', text: 'Group sessions and one-to-one check-ins, in person or online.', hue: 'coral' },
      { weeks: 'Weeks 9–12', title: 'Fitness', text: 'Four weekly one-hour fitness sessions.', hue: 'lilac' },
    ],
    after: "Beyond the Tills is one part of Shirley's. Everyone on the course can carry on with MOVE, CONNECT and our wider support afterwards.",
  },
  employers: {
    eyebrow: 'For employers',
    heading: 'Your team carries what happens on the shop floor.',
    paragraphs: [
      "Cameras and guards deter incidents. They don't help the person afterwards. We work alongside your existing support, with managers as well as staff, and we measure what changes.",
      "We don't tell an employer what someone shares, or whether they're taking part, unless they agree.",
    ],
    primaryCta: { label: 'Start a conversation', href: '/lets-talk#employers' },
    secondaryCta: { label: 'Partner with us', href: '/partners' },
  },
};
