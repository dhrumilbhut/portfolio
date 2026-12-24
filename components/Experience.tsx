"use client";

import { useState } from 'react';
import { Briefcase, ChevronDown } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import Section from '@/components/SectionHeading';

type Role = {
  title: string;
  company: string;
  period: string;
  location: string;
  description?: string;
  bullets: string[];
  tech?: string[];
  current?: boolean;
};

const roles: Role[] = [
  {
    title: 'Product Engineer',
    company: 'ZURU',
    period: '08/2023 to Present',
    location: 'Ahmedabad',
    current: true,
    description:
      "In-house platforms for ZURU's consumer brands (X-Shot, Bunch O Balloons, Robo Alive).",
    bullets: [
      "Owned the Creator Portal end to end as a new creator-facing product area of ZURU's own platform, building the APIs and their frontend integration: separate credential store, passwordless magic-link auth, three session personas, and a challenge video review state machine backed by 450 unit tests, plus level-up notifications.",
      "Own the backend for ZURU's in-house brand platforms. Built the brand asset library from scratch with brand teams for 20+ brands and 20K+ media assets: schema, 25+ APIs, brand-level RBAC and nested folders (recursive CTEs, cycle prevention). Rewrote multi-filter retrieval with CTEs, cutting query time by 40% and API response time by 20%. Built watermarking (sync for images, MediaConvert for video) and Lambda-based previews that cut compute cost by ~20% and load times by ~30%.",
      'Led the R&D and design of the licensor approval workflow with product owners and brand teams, a core feature used by internal licensor reviewers, through to production: a dual state machine for projects and assets, a DB trigger that recalculates project status, core columns plus JSONB for per-category fields, single and bulk review with version history, and write access enforced per brand.',
      "Built the async publishing pipeline that posts content to influencers' own Instagram, TikTok and YouTube accounts with BullMQ, Redis and RabbitMQ (deduplication, retries, concurrency limits), plus a webhook ingestion service for real-time Instagram and TikTok events. Designed separate inbound and outbound rate-limiting chains that respect Meta's 1,000 req/hr and YouTube's 10K/day limits, so the YouTube analytics sync covers 1,000+ channels with no quota violations.",
      'Built Creator Discovery with research and marketing teams so internal researchers can shortlist Instagram and TikTok creators and add up to 50 to a campaign in one atomic transaction, caching expiring photos in S3. Built the 10-level campaign folder hierarchy with recursive CTEs and per-brand Postgres advisory locks so concurrent moves cannot corrupt the tree.',
      'Implemented Azure AD SSO with domain restriction and least-privilege self-provisioning, a session dashboard with remote force-logout, immediate revocation on disable or delete, and an RBAC matrix of about 130 permissions across 7 roles.',
    ],
  },
];

// One role: a summary row (icon, company, title, dates) that toggles the
// details beneath it. Open by default so every bullet is visible on load.
const RoleItem = ({ role, index }: { role: Role; index: number }) => {
  const { ref, revealStyle } = useInView(index * 80);
  const [open, setOpen] = useState(true);
  const panelId = `role-${index}`;

  return (
    <div ref={ref} style={revealStyle} className="border-b border-dashed border-border last:border-0 pb-4 last:pb-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="group flex w-full items-center gap-3 text-left"
      >
        <span className="frame !p-1 flex-shrink-0" aria-hidden="true">
          <span className="frame-inner grid place-items-center w-9 h-9">
            <Briefcase className="w-4 h-4 text-foreground/80" />
          </span>
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2">
            <span className="text-base font-semibold text-foreground">{role.company}</span>
            {role.current && <span className="w-1.5 h-1.5 rounded-full bg-foreground/70" aria-hidden="true" />}
          </span>
          <span className="block text-[13px] text-muted">{role.title}</span>
        </span>
        <span className="text-right flex-shrink-0">
          <span className="block text-[13px] font-medium text-foreground">{role.period}</span>
          <span className="block text-[13px] text-muted">{role.location}</span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-muted flex-shrink-0 transition-transform duration-200 group-hover:text-foreground ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div id={panelId} className="mt-4 sm:pl-[3.75rem]">
          {role.description && (
            <p className="text-[15px] text-muted leading-relaxed mb-4">{role.description}</p>
          )}

          <ul className={`space-y-2.5 ${role.tech?.length ? 'mb-4' : ''}`}>
            {role.bullets.map((bullet) => (
              <li key={bullet} className="flex gap-3 text-sm text-muted leading-relaxed">
                <span className="mt-[9px] w-1 h-1 rounded-full bg-foreground/50 flex-shrink-0" aria-hidden="true" />
                {bullet}
              </li>
            ))}
          </ul>

          {role.tech && role.tech.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {role.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const Experience = () => (
  <Section id="experience" title="Where I've Shipped" tagline="The Path">
    <div className="space-y-4">
      {roles.map((role, i) => (
        <RoleItem key={role.company} role={role} index={i} />
      ))}
    </div>
  </Section>
);

export default Experience;
