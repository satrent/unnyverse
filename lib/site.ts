// The site's public address, used for full links (the RSS feed, link previews).
// On Vercel this is the project's main address: unnyverse.vercel.app for now, and
// unnyverse.org automatically once that domain is pointed at Vercel.
// Local builds fall back to unnyverse.org.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL || "unnyverse.org";

export const SITE_URL = `https://${host}`;
