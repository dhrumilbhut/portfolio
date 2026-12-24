import { savedPosts, type ExternalPost } from "@/lib/external-posts";
import { site } from "@/lib/site";

// Medium's feed carries the latest 10 posts; the Writing section shows 3 of
// them up front and the rest behind its "View all" toggle.

// Medium tags arrive as slugs ("backend-engineering"); these words keep
// their capitals when turned into labels.
const ACRONYMS: Record<string, string> = {
  ai: "AI",
  rag: "RAG",
  rags: "RAG",
  llm: "LLM",
  llms: "LLMs",
  mcp: "MCP",
  api: "API",
  javascript: "JavaScript",
  typescript: "TypeScript",
  nodejs: "Node.js",
  postgresql: "PostgreSQL",
  pageindex: "PageIndex",
};

const decodeEntities = (s: string) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");

const toText = (htmlFragment: string) =>
  decodeEntities(htmlFragment.replace(/<[^>]+>/g, ""))
    .replace(/\s+/g, " ") // also folds non-breaking spaces
    .trim();

// Text of an RSS element, with or without a CDATA wrapper.
const field = (item: string, tag: string) => {
  const m = item.match(new RegExp(`<${tag}>(?:<!\\[CDATA\\[)?([\\s\\S]*?)(?:\\]\\]>)?</${tag}>`));
  return m ? m[1] : "";
};

const formatTag = (slug: string) =>
  slug
    .split("-")
    .map((w) => ACRONYMS[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

// The opening paragraph of the post, cut at a word boundary.
const previewFrom = (contentHtml: string) => {
  const paragraphs = [...contentHtml.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((m) => toText(m[1]));
  const first = paragraphs.find((p) => p.length >= 80) ?? paragraphs[0] ?? "";
  return first.length > 280 ? `${first.slice(0, 280).replace(/\s+\S*$/, "")}…` : first;
};

const isoDate = (rfc822: string) => {
  const d = new Date(rfc822);
  return Number.isNaN(d.getTime()) ? "" : d.toISOString().slice(0, 10);
};

export function parseMediumFeed(xml: string): ExternalPost[] {
  const saved = new Map(savedPosts.map((p) => [p.link, p]));

  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
    .map(([, item]) => {
      const link = field(item, "link").split("?")[0].trim();
      const fromFeed: ExternalPost = {
        title: toText(field(item, "title")),
        date: isoDate(field(item, "pubDate")),
        tags: [...item.matchAll(/<category>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/category>/g)]
          .map((m) => formatTag(m[1].trim()))
          .slice(0, 4),
        preview: previewFrom(field(item, "content:encoded")),
        link,
      };
      // A saved entry overrides the feed (hand-written preview, full title).
      const override = saved.get(link);
      return override ? { ...fromFeed, ...override, date: fromFeed.date || override.date } : fromFeed;
    })
    .filter((p) => p.title && p.link && p.date);
}

const byDateDesc = (a: ExternalPost, b: ExternalPost) => (a.date < b.date ? 1 : -1);

// Latest Medium posts. Fetched at build time and refreshed daily with the page;
// any failure (network, Medium blocking the request, an unexpected feed)
// falls back to the saved list so the build never breaks.
export async function getMediumPosts(): Promise<ExternalPost[]> {
  try {
    const res = await fetch(site.mediumFeed, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-feed-reader/1.0)" },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const posts = parseMediumFeed(await res.text());
    if (posts.length === 0) throw new Error("feed contained no posts");
    return posts.sort(byDateDesc);
  } catch (err) {
    console.warn(`Medium feed unavailable, using saved posts: ${(err as Error).message}`);
    return [...savedPosts].sort(byDateDesc);
  }
}
