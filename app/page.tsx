import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Writing from "@/components/Writing";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import type { Metadata } from "next";
import { pageAlternates, site, siteOgDescription, yearsOfExperience } from "@/lib/site";

export const metadata: Metadata = {
  alternates: pageAlternates("/"),
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: site.jobTitle,
  description: siteOgDescription(),
  worksFor: { "@type": "Organization", name: "ZURU" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Darshan Institute of Engineering and Technology",
  },
  knowsAbout: [
    "Backend systems",
    "Applied AI",
    "Node.js",
    "TypeScript",
    "Python",
    "PostgreSQL",
    "RAG pipelines",
    "LLM evaluation",
  ],
  email: `mailto:${site.email}`,
  sameAs: [site.github, site.linkedin, site.medium],
};

export default function Home() {
  const years = yearsOfExperience();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <Hero serverYears={years} />
      <About serverYears={years} />
      <Experience />
      <Projects />
      <Writing />
      <Skills />
      <Contact />
    </>
  );
}
