# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Colleagues, developer community and people arriving from the owner's GitHub profile, curious about what he builds outside work.
- People checking him professionally (after meeting him, from LinkedIn, inside a company): they want to confirm who he is and what he can do.

The owner is **not** job hunting. The site must not read as an application or a call for work.

## Product Purpose

Personal portfolio of Cristian Palestrini, full-stack developer. It shows a small set of shipped side projects in depth, so a visitor understands both the products and the engineering decisions behind them. Success: a visitor leaves knowing what the three projects are, how they were built, and which technologies the owner uses.

## Positioning

Every project shown is finished and used by real people, and each case study explains concrete engineering decisions (rules engine vs LLM, durable queue, zero-cost hosting) taken from the real repositories. No tutorial projects, no invented metrics.

## Operating Context

- Static site, Italian at `/`, English at `/en/`, deployed to GitHub Pages from `CristianPale/CristianPale.github.io`.
- Visitors arrive mostly from GitHub and LinkedIn links, on desktop and phone.

## Capabilities and Constraints

- Stack: Astro 7, Tailwind CSS 4, self-hosted Familjen Grotesk, Big Shoulders Display and IBM Plex Mono, Phosphor icons. No client framework.
- Content lives in `src/data/projects.ts` (bilingual, with a `visible` flag per project) and `src/i18n/ui.ts`.
- Routes are fixed: `/`, `/en/`, `/progetti/<slug>/`, `/en/projects/<slug>/`, `/404`.
- Projects: Duskhearth (asynchronous RPG app with an AI narrator, published on the App Store and Google Play, private repo, site duskhearth.app), RingLife (self-hosted health dashboard, open source), Dopolavoro AtacCotral (football league website, private repo, live site). CoachBoard is in the data but hidden until it goes open source.
- Contact: plain links only (GitHub, LinkedIn, Instagram @palestrini, email palestrini.cristian@gmail.com). Based in Rome, stated in the role line. No invitation copy, no "write to me", no "looking for a role".
- Contact links: GitHub, LinkedIn, Instagram and email, all approved by the owner. No CV file is published; the technology list comes from the owner's CV.

## Evidence on Hand

- Screenshots: `src/assets/projects/` (Duskhearth: app screens in the new "Focolare" design from `frontend/assets/store/shots-next/` in the Duskhearth repo, status bar cropped, plus the marketing site. That set is still incomplete: add the remaining screens (character, combat, rolls, diary, Italian story) as they land; Dopolavoro desktop and mobile; RingLife: logo banner plus two Italian app screens, Today and Settings, sent by the owner).
- Case study facts come from each project's README and CLAUDE.md.
- Missing and not to be invented: English RingLife screens, any usage numbers or testimonials.

## Product Principles

1. The projects are the content; the site frames them and stays out of the way.
2. Facts from the repositories only. No invented metrics, clients or claims.
3. Both languages are first-class and equivalent.
4. Professional without selling: confident, specific, no call to action for hiring.
