// Saved copies of the Medium posts shown under "Writing".
//
// The live list comes from the Medium RSS feed (lib/medium.ts). This file has
// two jobs:
// 1. Fallback: if Medium cannot be reached at build or revalidation time, the
//    site shows these instead, so the section is never empty.
// 2. Overrides: when a feed post's link matches one here, the title, preview
//    and tags here win. Use it to hand-write a preview or fix a title Medium
//    truncates in its feed.
export type ExternalPost = {
  title: string;
  date: string; // ISO format: YYYY-MM-DD
  tags: string[];
  preview: string;
  link: string;
};

export const savedPosts: ExternalPost[] = [
  {
    title: 'I Just Learned AI Doesn’t Have to Talk to Be Useful (Meet Jev)',
    date: '2026-09-21',
    tags: ['Backend Engineering', 'Artificial Intelligence', 'Machine Learning', 'Software Development'],
    preview:
      'TypeSafe AI’s new “System One” model skips language entirely, and that might be the smarter move.',
    link: 'https://dhrumilbhut.medium.com/i-just-learned-ai-doesnt-have-to-talk-to-be-useful-meet-jev-560c48cccd9f',
  },
  {
    title: 'Four Rate Limiting Algorithms, One Redis Instance, and the Burst That Separates Them',
    date: '2026-08-10',
    tags: ['Redis', 'Design Systems', 'Rate Limiting', 'Backend Engineering'],
    preview:
      'Picture a client that fires 59 requests at second 59 of your rate limiting window, then fires 59 more at second 61. One algorithm lets all 118 through. Another allows roughly 40. A third allows zero after the spike is over. A fourth recovers in seconds while the others are still…',
    link: 'https://dhrumilbhut.medium.com/four-rate-limiting-algorithms-one-redis-instance-and-the-burst-that-separates-them-b22ff2c5d941',
  },
  {
    // Preview and tags carried over from the post's former on-site version.
    title: 'Why Your RAG System Gives Wrong Answers (And Why You Can’t Tell Which Part Broke)',
    date: '2026-06-23',
    tags: ['RAG', 'AI Observability', 'Backend'],
    preview:
      'Retrieval failures and generation failures look identical from the outside. Claim-level attribution tells you which one actually broke your RAG pipeline.',
    link: 'https://dhrumilbhut.medium.com/why-your-rag-system-gives-wrong-answers-and-why-you-cant-tell-which-part-broke-4603bb4c79e5',
  },
  {
    title: 'PageIndex: Vectorless, Human-Like RAG for Long Documents',
    date: '2026-03-06',
    tags: ['RAG', 'Document AI', 'AI', 'Vectorless RAG'],
    preview:
      'Addresses challenges with traditional RAG systems on lengthy PDFs. PageIndex uses tree-structured indexing instead of embeddings, allowing models to reason through document structure like humans navigating a table of contents.',
    link: 'https://dhrumilbhut.medium.com/pageindex-vectorless-human-like-rag-for-long-documents-092ddd56221c',
  },
  {
    // Medium truncates this title in its feed; the full title lives here.
    title: 'Transforming Voice into Code: Building an AI-Powered Voice Coding Assistant with Hybrid MCP',
    date: '2025-10-08',
    tags: ['AI Engineering', 'Generative AI', 'Voice Technology', 'MCP'],
    preview:
      'Describes a system enabling voice-to-code generation through a hybrid architecture supporting both REST APIs and the Model Context Protocol (MCP), emphasising structured AI communication for developer collaboration.',
    link: 'https://dhrumilbhut.medium.com/transforming-voice-into-code-building-an-ai-powered-voice-coding-assistant-with-hybrid-mcp-958ade5893cb',
  },
  {
    // Title kept exactly as published on Medium.
    title: 'Execution Context in JavaScript \u2014 How JavaScript code gets executed',
    date: '2023-05-11',
    tags: ['JavaScript', 'JavaScript Tips', 'JavaScript Development', 'Programming'],
    preview:
      'All JavaScript code needs to be hosted and run in some kind of environment. In most cases, that environment would be web browser.',
    link: 'https://dhrumilbhut.medium.com/execution-context-in-javascript-how-javascript-code-gets-executed-895171e27e52',
  },
];
