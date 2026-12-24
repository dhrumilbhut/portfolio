export const site = {
  name: "Dhrumil Bhut",
  title: "Dhrumil Bhut | Product Engineer",
  headline: "Product Engineer | Backend Systems & Applied AI",
  url: "https://dhrumilbhut.com",
  jobTitle: "Product Engineer",
  email: "dhrumilbhut@gmail.com",
  github: "https://github.com/dhrumilbhut",
  linkedin: "https://linkedin.com/in/dhrumilbhut",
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

// Short summary used for social previews; the full summary adds the stack line.
export function siteOgDescription(now: Date = new Date()): string {
  return `Product Engineer with ${formatYears(yearsOfExperience(now))} years in production, backend-heavy full stack. Builds backend systems that stay correct when things fail, plus the UI that uses them.`;
}

export function siteDescription(now: Date = new Date()): string {
  return `${siteOgDescription(now)} Stack: Node.js, TypeScript, Python. Applied AI: RAG, LLM evaluation.`;
}

// Social preview image (app/opengraph-image.png). A page that sets its own
// openGraph object replaces the root one, so those pages pass this explicitly.
export const ogImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Dhrumil Bhut, Product Engineer. Backend Systems and Applied AI. Builds backend systems that stay correct when things fail, plus the UI that uses them.",
};

// Canonical URL plus the RSS feed link. A page-level `alternates` replaces the
// root one, so every page builds both through this helper.
export function pageAlternates(path: string) {
  return {
    canonical: path,
    types: { "application/rss+xml": "/feed.xml" },
  };
}

export function formatDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
