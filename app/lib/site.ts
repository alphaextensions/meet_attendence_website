// Central site constants — single source of truth for URLs used across
// metadata, structured data, sitemap, robots, and internal links.

export const SITE_URL = "https://newbigtools.com";
export const SITE_NAME = "Trackr";

// Shown as the "last updated" date on articles and used as schema dateModified.
export const LAST_UPDATED = "2026-06-08";

export const CHROME_URL =
  "https://chromewebstore.google.com/detail/trackr-meet-attendance-tr/kpoenffbfhbnabeibidmmiagjmopeajk";

// Headline claims reused in copy + structured data so they stay in sync.
export const EDUCATOR_COUNT = 12000;
export const RATING_VALUE = 4.8;
export const RATING_COUNT = 318;

// Absolute URL helper.
export function url(path = "/"): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
