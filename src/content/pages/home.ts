/**
 * Home page copy. Source: the approved site concept (Claude design canvas, November 2026),
 * which broadens Shirley's from retail to anyone affected by violence and abuse, led by a
 * focus on violence against women and girls, with retail as one strand.
 * Updated December 2026 to the Business Plan 2027 to 2032 (site update brief).
 * Retail figures were checked against their sources on 7 October 2026 (docs/CONTENT-DEPENDENCIES.md).
 */
export const home = {
  meta: {
    title: "Shirley's Wellbeing CIC | Support after violence and abuse",
    // Link previews (og:title / twitter:title) on the home page.
    ogTitle: "Shirley's Wellbeing CIC: See the person first",
    description:
      'Support for anyone living with the effects of violence and abuse, led by a focus on women and girls. We come to you. Starting in Solihull and the West Midlands.',
  },
  hero: {
    eyebrow: 'For anyone affected by violence and abuse',
    title: "It happened. It's still with you.",
    lead:
      "Shirley's supports people living with the effects of violence and abuse, at home, at work or anywhere else, led by a focus on women and girls. You don't have to say what happened.",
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
    closing: "Many women live with abuse for years before anyone notices. If that's you, you're not too late, and you're not on your own.",
  },
  // Outreach places confirmed by the owner, 6 December 2026.
  comeToYou: {
    eyebrow: 'We come to you',
    heading: 'We come to you.',
    text: "Most of the women we support didn't come looking for help. Help came to them. We go to the places women already are: council-run childcare and nurseries, women's groups, and our own events in Solihull and the West Midlands. Or get in touch by phone, text or email, without needing to explain why.",
    cta: { label: 'Talk to us', href: '/lets-talk' },
  },
  help: {
    eyebrow: 'How we help',
    heading: 'What happens afterwards matters.',
    lead:
      "We don't investigate or decide who was to blame. We focus on you: how you're feeling, what's changed, and what might help you feel steady again. There's more than one way in.",
    // The steps themselves are in src/content/pages/shared.ts (journey).
    comingSoon: "We're designing more support with and for women and girls. Register your interest to hear first when new groups open.",
    register: { label: 'Register your interest', href: '/lets-talk#get-in-touch' },
    more: { label: 'All the ways we help', href: '/how-we-help' },
  },
  retail: {
    eyebrow: 'Violence at work · Retail',
    heading: 'Abuse is not part of the job.',
    lead:
      'Beyond the Tills is a 12-week course for shop-floor staff and supervisors living with the effects of abuse, threats or violence at work. It runs in person and online, so you can join from home, after a shift or on a break. Eight weeks of group support and one-to-one check-ins lead into four weekly one-hour fitness sessions. Managers have their own sessions, and owners can have one-to-one support.',
    onePart: "Beyond the Tills is one part of Shirley's. Everyone on the course can carry on with MOVE, CONNECT and our wider support afterwards.",
    primaryCta: { label: 'Retail support', href: '/retail' },
    secondaryCta: { label: 'For employers', href: '/partners' },
    stats: [
      { figure: '1,600', text: 'incidents of violence and abuse against UK retail staff every day', source: 'BRC Crime Survey 2026 (2024/25 data)', href: 'https://brc.org.uk/news-and-events/news/corporate-affairs/2026/ungated/hard-won-progress-on-crime-but-job-far-from-done/' },
      { figure: '71%', text: 'of the retail workers we surveyed were offered no support afterwards', source: "(Shirley's Wellbeing survey of 42 retail workers, 2026)" },
    ],
  },
  // Our goal. Source: Business Plan 2027 to 2032.
  goal: {
    eyebrow: 'Our goal',
    heading: 'No one should carry it alone.',
    text: "Our first goal is to support 5,000 women and girls by 2032, including 1,000 through a full course of therapy. It's a step towards a bigger vision: reaching 100,000 women and girls who have had no support at all. We measure what changes for every woman, from the day she first meets us, and we'll share our results here.",
    // Shown only when SHOW_IMPACT is true in src/config/flags.ts.
    // TODO: add verified impact figures here (for example { figure: '', text: '', source: '' }). Do not invent numbers.
    impact: [] as { figure: string; text: string; source: string }[],
  },
};
