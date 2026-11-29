/**
 * Home page copy. Source: the approved site concept (Claude design canvas, November 2026),
 * which broadens Shirley's from retail to anyone affected by violence and abuse, led by a
 * focus on violence against women and girls, with retail as one strand.
 * Retail figures were checked against their sources on 7 October 2026 (docs/CONTENT-DEPENDENCIES.md).
 */
export const home = {
  meta: {
    title: "Shirley's Wellbeing CIC | Support after violence and abuse",
    description:
      "Shirley's supports people living with the effects of violence and abuse, at home, at work or anywhere else, with a particular focus on women and girls. You don't have to tell us what happened.",
  },
  hero: {
    eyebrow: 'For anyone affected by violence and abuse',
    title: "It happened. It's still with you.",
    lead:
      "Shirley's supports people living with the effects of violence and abuse, at home, at work or anywhere else, with a particular focus on women and girls. You don't have to tell us what happened. You don't have to carry it on your own.",
    primaryCta: { label: 'Talk to us', href: '/lets-talk' },
    secondaryCta: { label: 'See how we help', href: '/how-we-help' },
  },
  who: {
    eyebrow: 'Who we support',
    heading: 'Whoever you are, wherever it happened.',
    lead: 'Our work is led by a focus on violence against women and girls. Everyone affected by violence or abuse is welcome.',
    cards: [
      {
        tag: 'Our focus',
        title: 'Women and girls affected by violence',
        text: "Domestic abuse, sexual violence, stalking, harassment and coercive control. Support shaped around women's experiences.",
        link: { label: 'Find support', href: '/who-we-support#women-and-girls' },
        tone: 'lilac',
      },
      {
        tag: 'Open to everyone',
        title: 'Anyone living with the effects of violence',
        text: "At home, in a relationship or in the community. Whatever happened, and however long ago, you don't have to explain it.",
        link: { label: 'How we help', href: '/how-we-help' },
        tone: 'sky',
      },
      {
        tag: 'At work',
        title: 'People in retail facing abuse at work',
        text: 'Shop-floor staff, supervisors and managers dealing with the aftermath of abuse, threats and violence on the job.',
        link: { label: 'Retail support', href: '/retail' },
        tone: 'sun',
      },
    ],
  },
  help: {
    eyebrow: 'How we help',
    heading: 'What happens afterwards matters.',
    lead:
      "We don't investigate or decide who was to blame. We focus on you: how you're feeling, what's changed, and what might help you feel steady again. There's more than one way in.",
    routes: [
      { title: 'TALK', text: 'Small, informal conversations with people who understand.', strong: 'Nobody is ever asked to describe what happened.' },
      { title: 'CONNECT', text: "Meet others who've been through something similar, so you're not the only one in the room who gets it." },
      { title: 'BE SUPPORTED', text: 'Help finding the right next step when you need more, including specialist domestic abuse services, NHS Talking Therapies and your GP.' },
      { title: 'MOVE', text: 'Group movement and accessible fitness at your own pace.', strong: 'For wellbeing, not a replacement for therapy.' },
    ],
    comingSoon: "We're designing more support with and for women and girls. Register your interest to hear first when new groups open.",
    register: { label: 'Register your interest', href: '/lets-talk#get-in-touch' },
    more: { label: 'All the ways we help', href: '/how-we-help' },
  },
  retail: {
    eyebrow: 'Violence at work · Retail',
    heading: 'Abuse is not part of the job.',
    lead:
      'Beyond the Tills is our 12-week wellbeing and recovery programme for shop-floor staff, supervisors and managers still feeling the effects of violence or abuse at work, with one-to-one support for owners and managers.',
    primaryCta: { label: 'Retail support', href: '/retail' },
    secondaryCta: { label: 'For employers', href: '/partners' },
    stats: [
      { figure: '1,600', text: 'incidents of violence and abuse against UK retail staff every day', source: 'BRC Crime Survey 2026 (2024/25 data)', href: 'https://brc.org.uk/news-and-events/news/operations/2026/ungated/brc-crime-report-2026/' },
      { figure: '71%', text: 'of the retail workers we surveyed were offered no support afterwards', source: '(our survey of 42 retail workers, 2026)' },
    ],
  },
};
