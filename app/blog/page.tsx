import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { WritingRow, type WritingEntry } from "@/components/WritingList";
import Section from "@/components/SectionHeading";
import { ogImage, pageAlternates, site } from "@/lib/site";

const description =
  "Writing on backend engineering, RAG pipelines and applied AI in production.";

export const metadata: Metadata = {
  title: "Writing",
  description,
  alternates: pageAlternates("/blog"),
  // Its own preview, so a shared /blog link does not look like the home page.
  openGraph: {
    title: `Writing | ${site.name}`,
    description,
    type: "website",
    url: "/blog",
    siteName: site.name,
    images: [ogImage],
  },
};

export default function BlogPage() {
  const entries: WritingEntry[] = getAllPosts().map((post) => ({
    title: post.frontmatter.title,
    date: post.frontmatter.date,
    tags: post.frontmatter.tags,
    preview: post.frontmatter.description,
    href: `/blog/${post.slug}`,
    external: false,
    readingTime: post.readingTime,
  }));

  return (
    <Section
      as="h1"
      title="Writing"
      action={
        <a
          href="https://medium.com/@dhrumilbhut"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[13px] text-muted hover:text-foreground transition-colors whitespace-nowrap"
        >
          Medium ↗
        </a>
      }
    >
      {entries.map((entry, i) => (
        <WritingRow key={entry.href} entry={entry} index={i} />
      ))}
    </Section>
  );
}
