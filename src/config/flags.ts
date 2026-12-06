/**
 * Content flags: switch parts of the site on or off.
 * Change true/false here and rebuild. Nothing else needs editing.
 */

/**
 * Step 5 of the support journey (THERAPY) on Home and How we help.
 * Turn on only once therapy is funded.
 * TODO before turning on: About (src/content/pages/about.ts, "We're not") and How we help
 * (src/content/pages/how-we-help.ts, "Support, not treatment") both say Shirley's is not
 * therapy. Reword those lines at the same time.
 */
export const SHOW_THERAPY = false;

/**
 * The impact figures block under "No one should carry it alone." on Home.
 * TODO: add verified figures in src/content/pages/home.ts (goal.impact) before turning on.
 */
export const SHOW_IMPACT = false;

/**
 * The Partners item in the main menu and the partner logo band on /partners.
 * Logos approved by the owner on 27 November 2026. The employer content on /partners
 * (linked from "For employers") stays visible either way.
 */
export const SHOW_PARTNERS = true;
