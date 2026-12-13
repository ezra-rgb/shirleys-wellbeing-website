# Shirley's Wellbeing CIC website (V2)

Public website for Shirley's Wellbeing CIC: for anyone affected by violence and abuse, with a particular focus on violence against women and girls (VAWG), and a dedicated strand for people in retail.

The current site follows the approved site concept of November 2026 (a Claude design canvas): black sections broken up by light ones, the colourful "hope" buttons and accents, a text logo (option C) with the three-women icon used separately, and a safety strip with a quick exit button on every page. The earlier retail-only V2 design is in `design/v2/` and in Git history.

Built with [Astro](https://astro.build) (static output), plain CSS tokens and self-hosted fonts (Archivo 800, Public Sans). No backend, no forms, no database, no analytics, no cookies, no third-party scripts.

## Run locally

```bash
npm install
npm run dev        # http://localhost:4321
npm run check      # content check + type check
npm run build      # content check, astro build, then verification of dist/
npm run preview    # serve dist/
npm run og         # re-render public/og-share.png (the link preview image) with local Chrome (commit the result)
npm run brand      # re-derive logo files and icons from design/brand/logo-source.png (commit the results)
```

Node 20 or later.

## Deploy

Render Static Site, auto-deploys from `main` on GitHub. Build command `npm run build`, publish directory `dist`. www is canonical; Render 301s the apex to it. DNS and email are managed elsewhere and are not part of this repo.

Pages are emitted as `about.html` etc. and served at `/about`. `SeoHead.astro` strips the extension so canonicals, `og:url` and the sitemap all use the clean served URL.

## Routes

| Route | In primary nav | Indexed |
| --- | --- | --- |
| `/` | (logo); "We come to you" links to `/#we-come-to-you` | yes |
| `/who-we-support` | Who we support | yes |
| `/how-we-help` | How we help | yes |
| `/retail` | Retail | yes |
| `/about` | About | yes |
| `/partners` | Partners, while `SHOW_PARTNERS` is true (partner logo band at the top). Also the "For employers" page | yes |
| `/lets-talk` | Talk to us (CTA) | yes |
| `/beyond-the-tills` | (linked from Retail: full programme details) | yes |
| `/programmes`, `/sponsors` | (linked from older pages and Partners) | yes |
| `/staying-safe-online`, `/privacy`, `/safeguarding`, `/safeguarding-policy`, `/accessibility` | footer | yes |
| `/stories`, `/get-involved` | no, until genuine content exists | noindex |
| `/404` | | noindex |

Programme summaries live on `/how-we-help#programmes`; Beyond the Tills detail is on `/beyond-the-tills`.

## Where things live

| What | Where |
| --- | --- |
| Organisation facts, contact, crisis lines, company details | `src/config/site.ts` |
| Navigation | `src/config/navigation.ts` |
| Content flags (`SHOW_THERAPY`, `SHOW_IMPACT`, `SHOW_PARTNERS`) | `src/config/flags.ts` |
| Support journey steps (Home and How we help) | `src/content/pages/shared.ts` (`journey`) |
| Photo slots (brief, alt text, ratio) | `src/config/photos.ts` |
| Page copy | `src/content/pages/*.ts` |
| Policy page copy | `src/pages/privacy.astro`, `safeguarding.astro`, `safeguarding-policy.astro`, `accessibility.astro` |
| Design tokens, including the "hope" accent colours | `src/styles/tokens.css` |
| Partner logos (Partners page band) | `src/config/partners.ts`, `src/assets/sponsors/` |
| Text logo | `src/components/Logo.astro` |
| Icon source and derived files | `design/brand/logo-source.png`, `src/assets/brand/`, `public/favicon-32.png`, `public/apple-touch-icon.png` |
| Brand illustrations (sunrise hero, programme stand-ins, route icons) | `src/components/HopeHorizon.astro`, `ProgrammeArt.astro`, `RouteIcon.astro` |
| Global styles and tones | `src/styles/base.css` |
| Outstanding content | `docs/CONTENT-DEPENDENCIES.md` |

## Common changes

**Add a photograph.** Save it as `src/assets/photos/<slot>.jpg` using a slot name from `src/config/photos.ts`, and write its `alt` there describing what it actually shows. Until a file exists the slot renders nothing. The build fails if a photo has no alt text. Documentary photography only; no stock images. Until a programme photo exists, `/programmes` shows a line-art illustration in its place, and About shows the sunrise illustration until the founder portrait exists.

**Change the logo.** The logo is text, in `src/components/Logo.astro`. The three-women icon (footer, favicon, social image) comes from `design/brand/logo-source.png`: replace it and run `npm run brand`, then `npm run og`.

**Switch a section on or off.** Edit `src/config/flags.ts` (true/false) and rebuild. Read the comment above each flag first: `SHOW_THERAPY` needs two "not therapy" lines reworded at the same time, and `SHOW_IMPACT` needs verified figures added.

**Add a partner logo.** Put the file in `src/assets/sponsors/` and add an entry to `src/config/partners.ts`. Only add logos the organisation has agreed to.

**Add the consented quote on Home.** Fill `home.problem.quote` in `src/content/pages/home.ts` and set `consentConfirmed: true`.

**Add a story.** Add markdown to `src/content/stories/`. The schema requires `consentConfirmed: true` and a `consentDate`.

## Build guards

`scripts/check-content.mjs` (before build) fails on em dashes, retired taglines, mock-up alt text, filler text, or photos without alt text.

`scripts/check-dist.mjs` (after build) fails if any page has a wrong canonical or `og:url`, missing metadata, a broken internal link or anchor, an image without meaningful alt text, placeholder text, a missing crisis strip, quick exit button or footer crisis panel, a missing footer policy link or company details, an unexpected phone/email link, insecure content, or a broken heading order. It also checks the sitemap and robots.txt.

## Tone and claims

"See the person first." is the only tagline. Nobody is ever asked to describe what happened. Shirley's is not an emergency service, therapy, trauma treatment or an investigator, and the site must not imply otherwise. Every page keeps the safety strip (999, the Silent Solution, the National Domestic Abuse Helpline) and the quick exit button. Don't publish statistics, testimonials, partnerships or outcomes that haven't been verified.
