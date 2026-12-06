/**
 * Site configuration: the single source of truth for organisation facts,
 * contact details, crisis lines and legal identifiers.
 * Change values here, never inside components.
 *
 * Anything still awaiting confirmation is listed in docs/CONTENT-DEPENDENCIES.md.
 * An empty string means "not supplied": the component that uses it renders nothing
 * rather than a guess.
 */
export const site = {
  name: "Shirley's Wellbeing CIC",
  shortName: "Shirley's",
  // The only retained tagline (V2 mandate, section 3).
  tagline: 'See the person first.',
  audience: 'For anyone affected by violence and abuse, with a particular focus on women and girls',
  region: 'Solihull and the West Midlands',
  locationLine: 'Beginning locally in Solihull and the West Midlands.',

  contact: {
    phoneDisplay: '07913 204385',
    phoneHref: 'tel:+447913204385',
    smsHref: 'sms:+447913204385',
    email: 'hello@shirleyswellbeingcic.co.uk',
    emailHref: 'mailto:hello@shirleyswellbeingcic.co.uk',
  },

  // Source: Companies House, company 17308401 (checked 7 October 2026).
  legal: {
    companyNumber: '17308401',
    placeOfRegistration: 'England and Wales',
    // The full Companies House street address is treated as private, so only the town is shown.
    registeredOffice: 'Sutton Coldfield',
    companiesHouseUrl: 'https://find-and-update.company-information.service.gov.uk/company/17308401',
  },

  // Crisis signposting shown in the top strip and the footer panel on every page.
  // Source: policeconduct.gov.uk, Silent Solution (checked 27 November 2026). Mobiles only.
  silentSolution: "Can't speak? From a mobile, dial 999, then press 55 when asked.",
  // Where the quick exit button sends the visitor. A neutral, everyday site.
  quickExitUrl: 'https://www.bbc.co.uk/weather',

  crisis: {
    notEmergency: "Shirley's is not an emergency service",
    lines: [
      { label: 'In immediate danger', name: '999', href: 'tel:999' },
      // Source: refuge.org.uk and gov.uk, "0808 2000 247", free, 24 hours (checked 27 November 2026).
      { label: 'National Domestic Abuse Helpline, 24 hours', name: '0808 2000 247', href: 'tel:+448082000247' },
      { label: 'Someone to talk to, any time', name: 'Samaritans 116 123', href: 'tel:116123' },
      { label: 'Urgent but not an emergency', name: 'NHS 111', href: 'tel:111' },
      // Source: retailtrust.org.uk, "UK: 0808 801 0808", 24 hours (checked 7 October 2026).
      { label: 'Retail Trust helpline, 24 hours', name: '0808 801 0808', href: 'tel:+448088010808' },
    ],
  },

  // Social profiles shown in the footer. Empty string = not supplied, nothing renders.
  social: {
    // TODO: confirm this URL once the company LinkedIn page exists.
    linkedin: 'https://www.linkedin.com/company/shirleys-wellbeing-cic',
  },

  copyrightYear: new Date().getFullYear(),
};
