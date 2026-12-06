/**
 * Copy used on more than one page.
 * Source: V2 design (home.pdf) and the V2 mandate, sections 4 and 6.
 */
import { SHOW_THERAPY } from '../../config/flags';

export const expectations = {
  heading: 'What you can expect from us',
  items: [
    { lead: 'You decide how much to share.', text: 'Saying nothing about what happened is completely fine.' },
    { lead: 'You can stop at any time.', text: 'No pressure to come back, and no explanation needed.' },
    { lead: 'Your safety comes first.', text: "We'll agree with you how and when it's safe to get in touch." },
    { lead: "We'll tell you what happens next", text: 'before it happens.' },
    {
      // The full confidentiality terms and safeguarding exceptions are awaiting approval
      // (docs/CONTENT-DEPENDENCIES.md). Only the serious-risk-of-harm example is supplied.
      lead: 'Confidentiality.',
      text: 'We treat what you tell us with care. In rare situations, such as a serious risk of harm, information may need to be shared.',
      link: { label: 'How confidentiality works', href: '/safeguarding' },
    },
  ],
};

/**
 * The support journey, in order. Used on Home and How we help.
 * Source: Business Plan 2027 to 2032 (site update brief, December 2026).
 * THERAPY shows only when SHOW_THERAPY is true in src/config/flags.ts.
 */
const allJourneySteps = [
  { title: 'TALK', text: 'Small, informal conversations with people who understand, online and through our mobile group.', strong: 'Nobody asks you to describe what happened.' },
  { title: 'CONNECT', text: "Meet others who've been through similar things, online or in person." },
  { title: 'MOVE', text: "Group movement and accessible fitness at your own pace, to build confidence and resilience. MOVE is where Shirley's began.", strong: "It's for wellbeing, not a replacement for therapy." },
  { title: 'BE SUPPORTED', text: 'Help finding next steps, including specialist domestic abuse services, NHS Talking Therapies and your GP.' },
  { title: 'THERAPY', text: 'When you need more, we can fund a course of trauma-informed therapy with an accredited therapist.', therapy: true },
];

export const journey = {
  line: "Our support is one journey. Start wherever feels right, take the next step when you're ready, and come back whenever you need to.",
  steps: allJourneySteps.filter((s) => SHOW_THERAPY || !s.therapy),
};

export const supportRoutes = {
  heading: 'Other support',
  intro:
    "These are specialist services run by other organisations. Shirley's doesn't provide them, but we can help you find the right one.",
  items: [
    {
      // Source: refuge.org.uk, checked 27 November 2026. Run by Refuge, for women; men are signposted separately by Refuge.
      name: 'National Domestic Abuse Helpline',
      text: 'Free, confidential support for women experiencing domestic abuse, and for friends, family and colleagues supporting someone. Run by Refuge, 24 hours a day.',
      phone: { label: '0808 2000 247', href: 'tel:+448082000247' },
      link: { label: 'Visit the helpline', href: 'https://nationaldahelpline.org.uk/' },
    },
    {
      name: 'NHS Talking Therapies',
      text: 'Free NHS talking therapy for anxiety and depression in England. You can refer yourself.',
      link: { label: 'Find NHS Talking Therapies near you', href: 'https://www.nhs.uk/nhs-services/mental-health-services/find-nhs-talking-therapies-for-anxiety-and-depression/' },
    },
    {
      name: 'Your GP',
      text: 'Your GP can talk through how you are feeling and what support is available, including referrals.',
    },
    {
      name: 'Retail Trust',
      text: 'The charity for people who work in retail. Its wellbeing helpline is free and open 24 hours.',
      phone: { label: '0808 801 0808', href: 'tel:+448088010808' },
      link: { label: 'Visit Retail Trust', href: 'https://www.retailtrust.org.uk/' },
    },
    {
      name: 'Samaritans',
      text: 'Someone to talk to, any time, day or night.',
      phone: { label: '116 123', href: 'tel:116123' },
      link: { label: 'Visit Samaritans', href: 'https://www.samaritans.org/' },
    },
  ],
};
