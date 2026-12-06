/**
 * About page copy. Originally from design/v2/about.pdf; broadened in the approved site concept
 * (November 2026) to the wider mission: anyone affected by violence and abuse, led by a focus
 * on women and girls, with retail as a strand. The story is unchanged.
 */
import denisePhoto from '../../assets/team/denise-sutherland.jpg';

export const about = {
  meta: {
    title: "About Shirley's | Named after Shirley, built for the person afterwards",
    description:
      "Shirley's Wellbeing CIC is a community interest company for people dealing with the aftermath of violence and abuse, with a particular focus on women and girls. What we are, what we're not, and how we work.",
  },
  hero: {
    eyebrow: 'People always first',
    title: 'Named after Shirley. Built for the person afterwards.',
    lead:
      "Shirley's Wellbeing CIC is a community interest company for people dealing with the aftermath of violence and abuse, with a particular focus on women and girls, and a dedicated strand for people in retail.",
  },
  story: {
    heading: 'Our story',
    paragraphs: [
      "Shirley was Denise Sutherland's mother. Her way of seeing the person first, and of noticing when someone was struggling, is the heart of the organisation that carries her name.",
      "Denise spent more than 20 years in retail, including in management. She knows what it's like to be the one called to the front when a customer turns, and the one expected to hold the team together afterwards. Alongside retail she brings experience in fitness, counselling training and supporting people through domestic violence.",
    ],
    closingLead: 'That combination shaped one question:',
    question: 'What happens to the person afterwards?',
  },
  // Who we are. LinkedIn links and photos render only once supplied.
  // Denise's photo is her LinkedIn profile picture (200 x 200), used with her permission, 29 November 2026.
  team: {
    heading: 'Who we are',
    // Source: Business Plan 2027 to 2032 (site update brief, December 2026).
    intro: [
      "Shirley's began with MOVE, Denise Sutherland's first project, created to help women build confidence and resilience through movement. The rest of our support grew around it. Today Shirley's Wellbeing CIC supports anyone living with the effects of violence and abuse, led by a focus on women and girls, starting in Solihull and the West Midlands.",
      "Shirley's Wellbeing CIC is a Community Interest Company. Our directors are Denise Sutherland and Kim Jenkins.",
    ],
    people: [
      {
        name: 'Denise Sutherland',
        role: 'Founder and Director',
        linkedin: 'https://www.linkedin.com/in/denise-sutherland-122b32307/',
        photo: denisePhoto,
        photoAlt: 'Denise Sutherland smiling, in a white shirt',
      },
      { name: 'Kim Jenkins', role: 'Director', linkedin: '', photo: undefined, photoAlt: '' },
    ],
  },
  areNot: {
    heading: "What we are, and what we're not",
    are: {
      label: 'We are',
      items: [
        'Group support, movement and conversation for people affected by violence and abuse',
        'A route to specialist help when someone needs more, including domestic abuse services, NHS Talking Therapies and their GP',
        'Support for managers and supervisors, who are often both targets and the people expected to help',
        'A partner to employers and organisations, alongside the support they already offer',
      ],
    },
    not: {
      label: "We're not",
      items: [
        'An emergency or crisis service',
        // TODO when SHOW_THERAPY is turned on: reword this line (see src/config/flags.ts).
        'Therapy or treatment for trauma',
        "Investigators. We don't look into incidents or decide who was to blame",
        "Going to ask you to relive what happened. Nobody is ever asked to describe what happened",
      ],
    },
  },
  approach: {
    heading: 'How we work',
    subheading: 'Starting small and local, to get it right.',
    lead: "We're starting in Solihull and the West Midlands, so we can get it right before we grow.",
    commitments: [
      { title: 'Grounded in evidence', text: 'Our programmes follow what the research says helps after a difficult experience, and avoid what can make things worse.' },
      { title: 'Built with the people we support', text: 'Our 2026 survey of retail staff shaped our first programmes, and feedback keeps shaping what we offer.' },
      { title: 'Measured honestly', text: "We track wellbeing, confidence and help-seeking before and after, and we'll publish what we find." },
      { title: 'Safe by design', text: "You choose how much to share, you can opt out at any point, and we'll always tell you what happens next." },
    ],
  },
  values: {
    heading: 'Our values',
    items: [
      { name: 'People', line: 'See the person first.' },
      { name: 'Trust', line: 'Earn it. Build it. Protect it.' },
      { name: 'Respect', line: 'For yourself. For others.' },
      { name: 'Community', line: 'Bringing people together.' },
    ],
  },
};
