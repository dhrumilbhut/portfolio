"use client";

import { Github, Linkedin, Mail } from 'lucide-react';
import { useYearsOfExperience } from '@/hooks/useYearsOfExperience';
import { formatYears, site } from '@/lib/site';
import Rule from '@/components/Rule';

const socials = [
  { label: 'GitHub', href: site.github, icon: Github },
  { label: 'LinkedIn', href: site.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail },
];

const Hero = ({ serverYears }: { serverYears: number }) => {
  const years = useYearsOfExperience(serverYears);
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative">
      {/* Dot-grid banner */}
      <div className="p-3">
        <div className="dot-grid h-32 sm:h-44 rounded-md" aria-hidden="true" />
      </div>
      <Rule />

      {/* Profile row: framed photo, name, title line */}
      <div className="flex items-center gap-4 p-4 animate-fade-in">
        <div className="frame flex-shrink-0">
          {/* 240px source covers the 80px display size at 3x; eager since it is above the fold. */}
          <img
            src="/avatar.webp"
            alt="Dhrumil Bhut"
            width={240}
            height={240}
            fetchPriority="high"
            decoding="async"
            className="frame-inner block w-16 h-16 sm:w-20 sm:h-20 object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="text-sm text-muted">Hi, I&apos;m</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground leading-tight">
            <span>Dhrumil</span> <span>Bhut</span>
          </h1>
          <p className="mt-1 flex items-center gap-2 text-[13px] text-muted">
            <span className="w-1.5 h-1.5 rounded-full bg-foreground/70 flex-shrink-0" aria-hidden="true" />
            Product Engineer · Backend Systems &amp; Applied AI
          </p>
        </div>
      </div>
      <Rule />

      <div className="p-4 animate-fade-in-1">
        <p className="text-[15px] sm:text-base text-muted leading-relaxed mb-6">
          Product Engineer with {formatYears(years)} years in production, backend-heavy full stack. Builds{' '}
          <strong className="text-foreground font-semibold">backend systems that stay correct when things fail</strong>,
          plus the UI that uses them.
        </p>

        <div className="flex flex-wrap items-center gap-2.5 mb-6">
          <button onClick={() => scrollTo('contact')} className="btn-primary">
            Let&apos;s talk →
          </button>
          <button onClick={() => scrollTo('projects')} className="btn-secondary">
            View selected work
          </button>
          <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="btn-secondary">
            Resume ↗
          </a>
        </div>

        <div className="flex flex-wrap gap-2">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith('http') ? '_blank' : undefined}
              rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="btn-secondary !py-1 !text-[13px]"
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
