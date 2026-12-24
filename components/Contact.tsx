"use client";

import { Github, Linkedin, Mail } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import Section from '@/components/SectionHeading';
import { site } from '@/lib/site';

const socials = [
  { label: 'GitHub', href: site.github, icon: Github },
  { label: 'LinkedIn', href: site.linkedin, icon: Linkedin },
  { label: 'Email', href: `mailto:${site.email}`, icon: Mail },
];

const Contact = () => {
  const { ref, revealStyle } = useInView();

  return (
    <Section id="contact" title="Contact">
      <div ref={ref} style={revealStyle} className="text-center py-6">
        <h3 className="text-3xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-foreground mb-5">
          Let&apos;s build
          <br />
          something <em className="italic underline decoration-dashed decoration-muted/60 underline-offset-[8px]">solid</em>
        </h3>

        <p className="max-w-md mx-auto text-[15px] text-muted leading-relaxed mb-8">
          Whether it&apos;s a side project, a collaboration, or just a chat about backend systems
          and AI, my inbox is open.
        </p>

        {/* Hatched band holding the email call to action */}
        <div className="stripes -mx-4 border-y border-dashed border-border px-4 py-5 mb-8">
          <a href={`mailto:${site.email}`} className="btn-primary !px-5 !py-2.5 font-mono !text-[13px]">
            {site.email}
            <span aria-hidden="true">→</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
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
    </Section>
  );
};

export default Contact;
