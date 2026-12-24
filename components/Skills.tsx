"use client";

import { useInView } from '@/hooks/useInView';
import Section from '@/components/SectionHeading';

type SkillCategory = {
  title: string;
  skills: string[];
};

const categories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    title: 'Backend & Infra',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'AWS (Lambda, S3)', 'Docker', 'Docker Compose', 'CI/CD', 'Azure AD SSO', 'Frontend Integration'],
  },
  {
    title: 'Data & Queues',
    skills: ['PostgreSQL', 'Redis', 'RabbitMQ', 'BullMQ', 'Celery', 'Schema Design'],
  },
  {
    title: 'Applied AI',
    skills: ['RAG Pipelines', 'pgvector', 'Embeddings', 'LLM Evaluation', 'OpenAI API'],
  },
  {
    title: 'Testing',
    skills: ['Jest', 'Unit Testing', 'Integration Testing', 'Statistical Testing'],
  },
];

// One group per row: the group name on the left, its chips on the right.
const SkillRow = ({ category, index }: { category: SkillCategory; index: number }) => {
  const { ref, revealStyle } = useInView(index * 50);

  return (
    <div
      ref={ref}
      style={revealStyle}
      className="grid sm:grid-cols-[150px_1fr] gap-2 sm:gap-4 py-3 first:pt-0 last:pb-0 border-b border-dashed border-border last:border-0"
    >
      <h3 className="text-sm font-medium text-foreground sm:pt-1">{category.title}</h3>
      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span key={skill} className="chip">
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
};

const Skills = () => (
  <Section id="skills" title="Technical Stack" tagline="Tools of the Trade">
    {categories.map((cat, i) => (
      <SkillRow key={cat.title} category={cat} index={i} />
    ))}
  </Section>
);

export default Skills;
