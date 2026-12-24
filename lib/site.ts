export const site = {
  name: "Dhrumil Bhut",
  title: "Dhrumil Bhut | Product Engineer",
  headline: "Product Engineer | Backend Systems & Applied AI",
  url: "https://dhrumilbhut.com",
  jobTitle: "Product Engineer",
  email: "dhrumilbhut@gmail.com",
  github: "https://github.com/dhrumilbhut",
  linkedin: "https://linkedin.com/in/dhrumilbhut",
  medium: "https://medium.com/@dhrumilbhut",
  // RSS feed the Writing section reads its posts from (lib/medium.ts).
  mediumFeed: "https://medium.com/feed/@dhrumilbhut",
  // First day in production (ZURU, 08/2023). Drives the years-of-experience stat.
  careerStart: "2023-08-01",
};

// Whole months since careerStart, rounded down to the nearest half year:
// 3.0 -> 3, 3.4 -> 3, 3.5 -> 3.5, 4.1 -> 4.
export function yearsOfExperience(now: Date = new Date()): number {
  const start = new Date(`${site.careerStart}T00:00:00Z`);
  const months =
    (now.getUTCFullYear() - start.getUTCFullYear()) * 12 +
    (now.getUTCMonth() - start.getUTCMonth()) -
    (now.getUTCDate() < start.getUTCDate() ? 1 : 0);
  return Math.max(0, Math.floor((months / 12) * 2) / 2);
}

// 3 -> "3+", 3.5 -> "3.5+"
export function formatYears(years: number): string {
  return `${years}+`;
}

// Short summary used for the meta description and social previews.
export function siteOgDescription(now: Date = new Date()): string {
  return `Product Engineer with ${formatYears(yearsOfExperience(now))} years in production, backend-heavy full stack. Builds backend systems that stay correct when things fail, plus the UI that uses them.`;
}

// Canonical URL plus the RSS link (the Medium feed, where the writing lives).
// A page-level `alternates` replaces the root one, so pages build both here.
export function pageAlternates(path: string) {
  return {
    canonical: path,
    types: { "application/rss+xml": site.mediumFeed },
  };
}
