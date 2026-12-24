"use client";

import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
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

// Posts shown before the "View all" toggle is opened.
const INITIAL_COUNT = 3;

const WritingList = ({ entries }: { entries: WritingEntry[] }) => {
  // Older posts start collapsed, like Other Projects.
  const [showAll, setShowAll] = useState(false);
  const first = entries.slice(0, INITIAL_COUNT);
  const rest = entries.slice(INITIAL_COUNT);

  return (
    <Section id="blogs" title="Writing" tagline="Notes from Production">
      <div>
        {first.map((entry, i) => (
          <WritingRow key={entry.href} entry={entry} index={i} />
        ))}
      </div>
      {showAll && rest.length > 0 && (
        <div id="more-writing" className="border-t border-dashed border-border mt-4 pt-4">
          {rest.map((entry, i) => (
            <WritingRow key={entry.href} entry={entry} index={i} />
          ))}
        </div>
      )}
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        {rest.length > 0 && (
          <button
            type="button"
            onClick={() => setShowAll((s) => !s)}
            aria-expanded={showAll}
            aria-controls="more-writing"
            className="btn-primary"
          >
            {showAll ? 'Show less' : `View all ${entries.length} posts`}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        )}
        <a href={site.medium} target="_blank" rel="noopener noreferrer" className="btn-secondary">
          Read more on Medium
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </Section>
  );
};

export default WritingList;
