"use client";

import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import Section from '@/components/SectionHeading';
import { useYearsOfExperience } from '@/hooks/useYearsOfExperience';
import { formatYears } from '@/lib/site';

function useCountUp(to: number, duration: number, active: boolean) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!active) return;
    let id: number;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      setVal((1 - Math.pow(1 - p, 3)) * to);
      if (p < 1) id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [active, to, duration]);
  return val;
}

type StatProps = { to: number; suffix: string; label: string; decimals?: number };

// Years figure is computed from site.careerStart; the rest come from the experience copy.
const buildStats = (years: number): StatProps[] => [
  { to: years, suffix: '+', label: 'Years in production', decimals: Number.isInteger(years) ? 0 : 1 },
  { to: 1000, suffix: '+', label: 'Channels in the YouTube analytics sync' },
  { to: 20, suffix: 'K+', label: 'Media assets in the brand asset library' },
  { to: 40, suffix: '%', label: 'Cut in query time' },
];

const StatCell = ({ to, suffix, label, decimals = 0, className = '' }: StatProps & { className?: string }) => {
  const { ref, inView } = useInView<HTMLDivElement>();
  const val = useCountUp(to, 1400, inView);
  const display =
    decimals > 0 ? val.toFixed(decimals) : Math.round(val).toLocaleString('en-US');
  return (
    <div ref={ref} className={`p-4 ${className}`}>
      <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground tabular-nums">
        {display}
        {suffix}
      </p>
      <p className="text-[13px] text-muted mt-1 leading-snug">{label}</p>
    </div>
  );
};

const About = ({ serverYears }: { serverYears: number }) => {
  const { ref, revealStyle } = useInView();
  const years = useYearsOfExperience(serverYears);
  const stats = buildStats(years);

  return (
    <Section id="about" title="About" tagline="The Engineer">
      <div ref={ref} style={revealStyle}>
        <h3 className="text-xl sm:text-2xl font-semibold tracking-tight leading-snug text-foreground mb-5">
          I build backend systems that{' '}
          <em className="italic underline decoration-dashed decoration-muted/60 underline-offset-[6px]">stay correct</em>{' '}
          when things fail, plus the UI that uses them.
        </h3>

        <p className="text-[15px] text-muted leading-relaxed mb-3">
          Product Engineer with {formatYears(years)} years in production, backend-heavy full stack. I build
          backend systems that stay correct when things fail, plus the UI that uses them, working with brand,
          research, product and growth teams.
        </p>
        <p className="text-[15px] text-muted leading-relaxed mb-6">
          Stack: <strong className="text-foreground font-semibold">Node.js, TypeScript, Python</strong>. Applied
          AI: <strong className="text-foreground font-semibold">RAG, LLM evaluation</strong>.
        </p>

        {/* Stats: framed grid, 2 across on mobile, 4 across from sm */}
        <div className="frame mb-4">
          <div className="frame-inner grid grid-cols-2 sm:grid-cols-4">
            {stats.map((s, i) => (
              <StatCell
                key={s.label}
                {...s}
                className={[
                  i % 2 === 1 ? 'border-l border-dashed border-border' : '',
                  i >= 2 ? 'border-t border-dashed border-border sm:border-t-0' : '',
                  i === 2 ? 'sm:border-l sm:border-dashed sm:border-border' : '',
                ].join(' ')}
              />
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          {/* Currently */}
          <div className="frame">
            <div className="frame-inner h-full p-4">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-faint mb-2">Currently</p>
              <p className="text-[15px] text-muted leading-relaxed">
                <strong className="text-foreground font-semibold">Product Engineer at ZURU</strong>. In-house
                platforms for ZURU&apos;s consumer brands (X-Shot, Bunch O Balloons, Robo Alive).
              </p>
            </div>
          </div>

          {/* Education */}
          <div className="frame">
            <div className="frame-inner h-full p-4">
              <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-faint mb-2">Education</p>
              <p className="text-[15px] text-foreground font-semibold leading-relaxed">
                B.E. Computer Science &amp; Engineering
              </p>
              <p className="text-[15px] text-muted leading-relaxed">
                Darshan Institute of Engineering and Technology, Rajkot, India
              </p>
              <p className="font-mono text-xs text-muted mt-2">2020 to 2024 · CGPA: 8.74</p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
