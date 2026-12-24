"use client";

import { ArrowUpRight } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import Section from '@/components/SectionHeading';
import { site } from '@/lib/site';

// One Medium post. Every entry links out to Medium.
export type WritingEntry = {
  title: string;
  date: string; // ISO
  tags: string[];
  preview: string;
  href: string;
};

const formatDate = (iso: string) => {
  const [year, month] = iso.split('-').map(Number);
  return new Date(year, month - 1).toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
};

const rowClassName =
  'group block py-4 first:pt-0 last:pb-0 border-b border-dashed border-border last:border-0';

const RowContent = ({ entry }: { entry: WritingEntry }) => (
  <div className="flex items-start justify-between gap-4">
    <div className="flex-1 min-w-0">
      <p className="font-mono text-xs text-muted mb-1.5">{formatDate(entry.date)}</p>
      <h3 className="text-base sm:text-[17px] font-semibold leading-snug text-foreground/90 group-hover:text-foreground transition-colors duration-200 mb-1.5">
        {entry.title}
      </h3>
      <p className="text-sm text-muted leading-relaxed line-clamp-2 mb-3">{entry.preview}</p>
      <div className="flex flex-wrap gap-1.5">
        {entry.tags.map((tag) => (
          <span key={tag} className="chip !text-xs !px-2 !py-0.5">
            {tag}
          </span>
        ))}
      </div>
    </div>
    <ArrowUpRight
      className="w-4 h-4 text-muted/50 group-hover:text-foreground flex-shrink-0 mt-6 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
      aria-hidden="true"
    />
  </div>
);

const WritingRow = ({ entry, index }: { entry: WritingEntry; index: number }) => {
  const { ref, revealStyle } = useInView<HTMLAnchorElement>(index * 60);

  return (
    <a
      ref={ref}
      href={entry.href}
      target="_blank"
      rel="noopener noreferrer"
      style={revealStyle}
      className={rowClassName}
    >
      <RowContent entry={entry} />
    </a>
  );
};

const WritingList = ({ entries }: { entries: WritingEntry[] }) => (
  <Section
    id="blogs"
    title="Writing"
    tagline="Notes from Production"
    action={
      <a
        href={site.medium}
        target="_blank"
        rel="noopener noreferrer"
        className="text-[13px] text-muted hover:text-foreground transition-colors whitespace-nowrap"
      >
        All posts on Medium ↗
      </a>
    }
  >
    {entries.map((entry, i) => (
      <WritingRow key={entry.href} entry={entry} index={i} />
    ))}
  </Section>
);

export default WritingList;
