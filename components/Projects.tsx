"use client";

import { useState } from 'react';
import { Github, ExternalLink, BookOpen, Package, ChevronDown, type LucideIcon } from 'lucide-react';
import { useInView } from '@/hooks/useInView';
import Section from '@/components/SectionHeading';

type CaseStudyLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type CaseStudy = {
  name: string;
  subtitle: string;
  details: string[];
  links: CaseStudyLink[];
};

type Project = {
  name: string;
  company?: string;
  description: string;
  tech: string[];
  github?: string | null;
  live?: string | null;
};

const caseStudies: CaseStudy[] = [
  {
    name: 'BehavTest',
    subtitle: 'Behavioral Regression Testing for AI Applications',
    details: [
      'Open source behavioral regression testing tool for LLM apps, agents and RAG pipelines. Published on npm, listed on the GitHub Marketplace, CI green on Ubuntu, macOS and Windows, versioned releases and a full documentation site.',
      'Core engine runs each test case through the real pipeline multiple times and compares against a baseline using statistically honest methods: Wilson confidence intervals, Fisher exact test and case-stratified permutation tests. Reports not significant when the data does not support a conclusion rather than forcing a verdict.',
      'Ships with RAG scorers (faithfulness at claim and answer level, retrieval with hit/recall/precision/MRR, contextRelevance per chunk), a lightweight local dashboard (same repo, built with AI assistants) with run comparison and calibration views, a GitHub Action for CI and a fire-and-forget SDK that adds zero latency to the host pipeline.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/dhrumilbhut/behavtest', icon: Github },
      { label: 'Documentation', href: 'https://dhrumilbhut.github.io/behavtest/', icon: BookOpen },
      { label: 'npm', href: 'https://www.npmjs.com/package/behavtest', icon: Package },
    ],
  },
  {
    name: 'ContextLens',
    subtitle: 'Self-Hosted RAG Observability Tool',
    details: [
      'Self-hosted, Dockerized stack: Python SDK, FastAPI ingest API, Celery worker, PostgreSQL with pgvector, Redis and a lightweight dashboard (same repo, built with AI assistants), with landing page and docs site.',
      'Pipeline decomposes every LLM response into atomic claims, embeds claims and source chunks in a single batched API call, attributes each via cosine similarity and classifies failures as retrieval failures (chunk never fetched) or generation failures (LLM misrepresented a chunk it had). Validated on a real 14-query RAG run: initial 0.75 threshold misclassified paraphrased claims; fixed with a three-band confidence model and separate refusal detection.',
    ],
    links: [
      { label: 'GitHub', href: 'https://github.com/dhrumilbhut/ContextLens', icon: Github },
      { label: 'Website', href: 'https://contextlens.dhrumilbhut.com/', icon: ExternalLink },
    ],
  },
  {
    name: 'PayFlow',
    subtitle: 'Payment Processing System',
    details: [
      'Async payment processing system with Node.js, RabbitMQ, PostgreSQL and Redis. Two-layer locking via Redis SET NX and PostgreSQL FOR UPDATE ensures no payment is double-processed under concurrent worker load. A lightweight dashboard in the same repo shows payment statuses and lets you add and adjust payments, with every API called from the UI.',
      'Circuit breaker for fast-fail on gateway outages, exponential backoff retries via Dead Letter Exchange and a crash-recovery watchdog for zero stuck payments under failure. Deployed with 47 unit and integration tests covering state transitions, race conditions and webhook conflict resolution.',
    ],
    links: [{ label: 'GitHub', href: 'https://github.com/dhrumilbhut/PayFlow', icon: Github }],
  },
];

const projects: Project[] = [
  {
    name: 'LLM Search Platform',
    description:
      'Production-grade RAG pipeline with Airflow-orchestrated ingestion, pgvector embeddings, and idempotent tasks with retries. MLflow model governance with metric-driven auto-promotion prevents silent regressions. Dual-server architecture serving REST and MCP-compliant JSON-RPC from a single logic layer.',
    tech: ['Python', 'PostgreSQL', 'pgvector', 'Apache Airflow', 'MLflow', 'LangChain', 'Docker'],
    github: 'https://github.com/dhrumilbhut/LLM-search',
    live: null,
  },
  {
    name: 'Voice-Driven AI Coding Assistant',
    description:
      'Converts natural speech into executable code using LLMs. Dual-server backend: REST API and MCP JSON-RPC server share a single logic layer, eliminating duplication. Real-time speech processing with structured project generation.',
    tech: ['Python', 'FastAPI', 'OpenAI API', 'MCP', 'Speech-to-Text', 'Text-to-Speech'],
    github: 'https://github.com/dhrumilbhut/voice-coding-assistant',
    live: null,
  },
  {
    name: 'Conversational RAG QA Chatbot',
    description:
      'Document Q&A system with PDF ingestion, persistent chat history, and context-aware retrieval. Maintains conversation memory for accurate multi-turn responses.',
    tech: ['Python', 'LangChain', 'Hugging Face', 'ChromaDB', 'Streamlit'],
    github: 'https://github.com/dhrumilbhut/Conversational-RAG-QA-Chatbot',
    live: null,
  },
  {
    name: 'Financial Content Automation',
    description:
      'Autonomous multi-agent system generating publication-ready financial content from live market data. Specialized agents handle ingestion, analysis, drafting, and QA with minimal human intervention.',
    tech: ['Python', 'CrewAI', 'LangChain', 'LLMs'],
    github: 'https://github.com/dhrumilbhut/Content-Creation-At-Scale',
    live: null,
  },
  {
    name: 'Multi-Source AI Search',
    description:
      'Conversational AI aggregating knowledge from Arxiv, Wikipedia, and DuckDuckGo into a unified experience. Combines structured tool use with LLM reasoning for accurate, real-time responses.',
    tech: ['Python', 'LangChain', 'Streamlit', 'Arxiv API', 'Wikipedia API'],
    github: 'https://github.com/dhrumilbhut/Search-Engine-With-Langchain',
    live: null,
  },
  {
    name: 'League of Legends Match Predictor',
    description:
      'ML model predicting match outcomes from historical game data using feature engineering, a PyTorch training pipeline, and evaluation across match statistics.',
    tech: ['Python', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy'],
    github: 'https://github.com/dhrumilbhut/League-of-Legends-Match-Predictor',
    live: null,
  },
];

// Featured case study: a dot-grid cover with the name and subtitle, then the
// details and the project's links as pills.
const CaseStudyCard = ({ study, index }: { study: CaseStudy; index: number }) => {
  const { ref, revealStyle } = useInView(index * 80);

  return (
    <article ref={ref} style={revealStyle} className="frame">
      <div className="frame-inner dot-grid relative grid place-items-center px-6 py-10 sm:py-12" aria-hidden="true">
        <span className="absolute top-2.5 left-3 font-mono text-[11px] text-faint">
          {String(index + 1).padStart(2, '0')}
        </span>
        <p className="bg-background/80 rounded-lg px-4 py-1 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          {study.name}
        </p>
      </div>

      <div className="px-3 pt-4 pb-3">
        <h3 className="text-lg font-semibold tracking-tight text-foreground">{study.name}</h3>
        <p className="font-mono text-[11px] tracking-[0.16em] uppercase text-muted mt-0.5">{study.subtitle}</p>

        <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-faint mt-4 mb-2">Details</p>
        <ul className="space-y-2.5">
          {study.details.map((detail) => (
            <li key={detail} className="flex gap-3 text-sm text-muted leading-relaxed">
              <span className="mt-[9px] w-1 h-1 rounded-full bg-foreground/50 flex-shrink-0" aria-hidden="true" />
              {detail}
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-2 mt-5">
          {study.links.map(({ label, href, icon: Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary !py-1 !text-[13px]"
              aria-label={`${study.name} ${label}`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              {label} ↗
            </a>
          ))}
        </div>
      </div>
    </article>
  );
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const { ref, revealStyle } = useInView((index % 2) * 60);

  return (
    <div ref={ref} style={revealStyle} className="frame flex">
      <div className="frame-inner flex flex-1 flex-col p-4">
        <div className="flex items-start justify-between gap-3 mb-2">
          <span className="font-mono text-[11px] text-faint" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex items-center gap-1 flex-shrink-0 -mt-1 -mr-1">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5 text-muted hover:text-foreground rounded-md transition-colors"
                aria-label={`${project.name} on GitHub`}
              >
                <Github className="w-4 h-4" />
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target={project.live !== '#' ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="p-1.5 text-muted hover:text-foreground rounded-md transition-colors"
                aria-label={`${project.name} live demo`}
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

        <h3 className="text-base font-semibold leading-snug text-foreground mb-2">{project.name}</h3>

        <p className="text-sm text-muted leading-relaxed mb-4 flex-grow">{project.description}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span key={t} className="chip !text-xs !px-2 !py-0.5">
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects = () => {
  // Other Projects starts collapsed: just the toggle button until clicked.
  const [showOther, setShowOther] = useState(false);

  return (
    <>
      <Section id="projects" title="Featured Work" tagline="Case Studies, In Depth">
        <div className="space-y-4">
          {caseStudies.map((study, i) => (
            <CaseStudyCard key={study.name} study={study} index={i} />
          ))}
        </div>
      </Section>

      <Section title="Other Projects" tagline="Under the Hood">
        {showOther && (
          <div id="other-projects" className="grid sm:grid-cols-2 gap-4 mb-4">
            {projects.map((project, i) => (
              <ProjectCard key={project.name} project={project} index={i} />
            ))}
          </div>
        )}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => setShowOther((s) => !s)}
            aria-expanded={showOther}
            aria-controls="other-projects"
            className="btn-primary"
          >
            {showOther ? 'Show less' : `View all ${projects.length} projects`}
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${showOther ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </Section>
    </>
  );
};

export default Projects;
