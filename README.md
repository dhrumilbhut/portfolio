# dhrumilbhut.com

Personal portfolio and blog of Dhrumil Bhut, Product Engineer (backend systems and applied AI). Live at [dhrumilbhut.com](https://dhrumilbhut.com).

## Stack

- [Next.js 15](https://nextjs.org) (App Router) with React 19 and TypeScript
- Tailwind CSS 3, themed through CSS variables (dark by default, with a light/dark toggle)
- MDX blog posts via `next-mdx-remote`, with syntax highlighting from `rehype-pretty-code` and Shiki
- Geist and Geist Mono, self-hosted from `app/fonts` (no Google Fonts request at build time)
- Deployed on Vercel

## Getting started

Requires Node.js 18.18 or newer (20+ recommended).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

There is no lint or test script. `npm run build` type-checks the project and is the check to run before pushing.

## Where the content lives

All page copy is plain data in the components, so most edits are a single file:

| What | File |
| --- | --- |
| Name, title, email, social links, meta descriptions | `lib/site.ts` |
| Hero (intro, call-to-action buttons) | `components/Hero.tsx` |
| About summary, stats, current role, education | `components/About.tsx` |
| Work experience | `components/Experience.tsx` (`roles` array) |
| Featured case studies and other projects | `components/Projects.tsx` (`caseStudies` and `projects` arrays) |
| Skills | `components/Skills.tsx` (`categories` array) |
| Contact section | `components/Contact.tsx` |
| Blog posts | `content/blog/*.mdx` |
| External (Medium) posts shown under Writing | `lib/external-posts.ts` |
| Resume PDF linked from the header and hero | `public/resume.pdf` |
| Social preview image | `app/opengraph-image.png`, `app/twitter-image.png` |

The "years in production" figure is not hardcoded: it is calculated from `careerStart` in `lib/site.ts` and refreshes daily.

## Writing a blog post

Add a file to `content/blog/`. The filename becomes the URL slug.

```mdx
---
title: "Post title"
description: "Meta description, under 160 characters."
date: "2026-06-01"
tags: ["RAG", "Backend"]
draft: false
closing: "Optional closing line shown after the post."
---

Post body in Markdown or MDX.
```

Posts with `draft: true` show in development but are left out of production builds. New posts appear automatically on `/blog`, in the home page Writing section, in `/feed.xml` and in `/sitemap.xml`.

## Project structure

```
app/            routes, root layout, global styles, fonts, social preview image
  blog/         blog index and post pages
  feed.xml/     RSS feed
components/     page sections and shared pieces (Section, Rule, ThemeToggle, BackToTop)
content/blog/   MDX posts
hooks/          scroll reveal and years-of-experience hooks
lib/            site config, blog loader, external posts
public/         favicon and resume
```
