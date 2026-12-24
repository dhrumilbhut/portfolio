import type { ReactNode } from "react";
import Rule from "@/components/Rule";

type SectionProps = {
  id?: string;
  title: string;
  tagline?: string;
  action?: ReactNode;
  children: ReactNode;
  as?: "h1" | "h2";
};

// One framed band of the page: an empty spacer strip, then the heading row
// held between two full-bleed dashed rules, then the section body.
const Section = ({ id, title, tagline, action, children, as: Heading = "h2" }: SectionProps) => (
  <section id={id} className="scroll-mt-14">
    <Rule />
    <div className="h-10" aria-hidden="true" />
    <Rule />
    <div className="flex items-baseline justify-between gap-4 px-4 py-3">
      <Heading className="text-lg font-semibold tracking-tight text-foreground">{title}</Heading>
      {(tagline || action) && (
        <div className="flex items-baseline gap-4">
          {tagline && (
            <p className="hidden sm:block font-mono text-[11px] tracking-[0.18em] uppercase text-faint">
              {tagline}
            </p>
          )}
          {action}
        </div>
      )}
    </div>
    <Rule />
    <div className="p-4">{children}</div>
  </section>
);

export default Section;
