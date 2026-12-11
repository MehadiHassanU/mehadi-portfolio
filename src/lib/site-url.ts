/**
 * The site origin for absolute URLs (sitemap, robots, OG cards).
 * Same resolution order as the root layout metadata.
 */
export function getSiteUrl(): string {
  const fromEnv =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : null);
  return (fromEnv ?? "http://localhost:3000").replace(/\/$/, "");
}
