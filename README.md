# dhrumilbhut.com

Personal portfolio of Dhrumil Bhut, Product Engineer (backend systems and applied AI). Live at [dhrumilbhut.com](https://dhrumilbhut.com).

## Stack

- [Next.js 15](https://nextjs.org) (App Router) with React 19 and TypeScript
- Tailwind CSS 3, themed through CSS variables (dark by default, with a light/dark toggle)
- Writing section pulled from Medium's RSS feed, with a saved fallback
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
| Medium posts shown under Writing | Medium itself (see below); fallback and overrides in `lib/external-posts.ts` |
| Resume PDF linked from the header and hero | `public/resume.pdf` |
| Social preview image | `app/opengraph-image.png`, `app/twitter-image.png` |

The "years in production" figure is not hardcoded: it is calculated from `careerStart` in `lib/site.ts` and refreshes daily.

## Writing

Posts live on [Medium](https://medium.com/@dhrumilbhut). The home page reads the Medium RSS feed (`lib/medium.ts`) and shows the latest 3, with the rest (up to the 10 Medium's feed carries) behind a "View all" toggle. It refreshes daily, so a new Medium post appears on the site within a day without a code change.

`lib/external-posts.ts` holds saved copies of those posts. They are used if Medium cannot be reached, and an entry whose `link` matches a feed post overrides its title, preview and tags (useful for a hand-written preview, or a title Medium truncates in its feed).

The old `/blog` and `/feed.xml` addresses redirect permanently to Medium (`next.config.ts`).

## Project structure

```
app/            routes, root layout, global styles, fonts, social preview image
components/     page sections and shared pieces (Section, Rule, ThemeToggle, BackToTop)
hooks/          scroll reveal and years-of-experience hooks
lib/            site config, Medium feed reader, saved posts
public/         favicon and resume
```
