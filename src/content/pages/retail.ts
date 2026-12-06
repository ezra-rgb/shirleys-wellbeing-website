/**
 * Retail page copy: the retail strand under the wider mission. Source: the approved site concept
 * (November 2026), condensed from the Beyond the Tills page (confirmed 26 October 2026) and the
 * former Home problem section. Figures checked 7 October 2026; see docs/CONTENT-DEPENDENCIES.md.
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
      { figure: '1,600', text: 'incidents of violence and abuse against UK retail staff every day, close to four times the pre-pandemic level.', source: 'BRC Crime Survey 2026 (2024/25 data)', href: 'https://brc.org.uk/news-and-events/news/corporate-affairs/2026/ungated/hard-won-progress-on-crime-but-job-far-from-done/', hue: 'sun' },
      { figure: '2 in 5', text: 'shopworkers say violence, threats and abuse cause them anxiety at work.', source: '(USDAW survey of 7,752 members)', href: 'https://www.usdaw.org.uk/latest-news/nearly-a-third-of-shopworkers-are-thinking-of-quitting-because-of-violence-threats-and-abuse-an-usdaw-survey-finds/', hue: 'coral' },
      { figure: '71%', text: 'of the retail workers we surveyed were offered no support afterwards.', source: "(Shirley's Wellbeing survey of 42 retail workers, 2026)", hue: 'sky' },
    ],
  },
  ways: {
    eyebrow: 'Beyond the Tills · Register your interest',
    heading: 'A 12-week programme. Three ways in.',
    lead: 'For people in retail still feeling the effects of violence or abuse at work. Building confidence, coping, connection and your next steps. Nobody is ever in the same group as their own line manager.',
    items: [
      { tag: 'Group', title: 'Staff', text: 'For shop-floor and front-line workers. Weekly group sessions with people who understand the job, plus six one-to-one coaching sessions.', hue: 'coral' },
      { tag: 'Group', title: 'Managers and supervisors', text: 'For managers dealing with their own experiences while supporting their team. A separate group, so you can speak openly, plus six one-to-one sessions.', hue: 'sky' },
      { tag: 'One to one', title: 'Owners and managers', text: 'For owners and managers whose staff have experienced violence or abuse. The same 12 weeks, personally, at times that fit around running a business.', hue: 'leaf' },
    ],
    more: { label: 'Full programme details', href: '/beyond-the-tills' },
  },
  weeks: {
    heading: 'What happens over 12 weeks.',
    lead: 'One group session a week, plus one-to-one coaching. You never have to share your incident.',
    cards: [
      { title: 'MOVE', text: 'Weekly non-contact boxercise for wellbeing, confidence and routine. Step out or slow down at any time.', hue: 'lilac' },
      { title: 'TALK', text: 'Practical workshops and fictional workplace scenarios to build confidence. Nobody has to take a turn.', hue: 'coral' },
      { title: 'Your crisis pack', text: 'A personal set of practical tools, built up over the 12 weeks, for when things feel difficult.', hue: 'sun' },
      { title: '1:1 support', text: 'Six fortnightly individual coaching sessions alongside the group. Coaching, not therapy.', hue: 'sky' },
    ],
    phases: [
      { weeks: 'Weeks 1–3', title: 'Settling in', text: 'Getting to know the group and simple ways to cope.', hue: 'sun' },
      { weeks: 'Weeks 4–6', title: 'Understanding work', text: 'Common flashpoints, your rights, and how to report.', hue: 'coral' },
      { weeks: 'Weeks 7–9', title: 'Confidence and voice', text: 'Practising calm responses with made-up scenarios.', hue: 'lilac' },
      { weeks: 'Weeks 10–12', title: 'Looking ahead', text: 'Home and family, warning signs, and what comes next.', hue: 'sky' },
    ],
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
