# Building a Fact-Checked Technical Portfolio on GitHub Pages

*Why I treated my personal portfolio like a production product: one source of truth, an automated fact-check gate, and a public home I fully own.*

## Executive Summary / Context

A portfolio is often the first artifact a hiring manager, founder, or senior engineer actually reads. If the page is vague, inflated, or quietly out of date, the rest of the work has to fight that first impression. I built [peter-madubueze.github.io](https://peter-madubueze.github.io) as the permanent home for my AI product, cloud architecture, and technical writing work, so the record of that work lives on a site I control.

The site is a live React and TypeScript application published on GitHub Pages. It is intentionally editorial rather than theatrical: serif headings, restrained layout, and direct links to live products, GitHub repositories, on-site articles, and product documents. The engineering problem I cared about was not animation. It was keeping every public claim aligned with a resume, a repository, or a reviewed document.

> **Key takeaway:** A portfolio earns trust when the copy, the repositories, and the published artifacts tell the same story. Automation helps only if the rules are explicit.

In this portfolio, the site is the index. CPP Mastermind and ApexQuant Online are the live products. The GitHub repositories show architecture and local engineering practice. The articles and product PDFs now sit on the same domain, so a reader does not have to leave the site to inspect the work.

## Problem & Constraints

Most technical portfolios fail in one of two ways. Either they are template pages full of motion that hide what the person actually built, or they are static pages that drift as projects change. I needed a page a busy reader could scan in a few minutes, and I needed that page to stay grounded.

The constraints were practical. Copy had to come from my standard resume and from repositories I could point to. I could not invent employers, dates, credentials, or metrics. Cloud work had to be described as cloud platforms such as AWS. Work authorization had to stay exact: authorized to work in the US, with no sponsorship required. Client work had to stay anonymized. The phone number stays off the public page; email and LinkedIn are the contact paths.

There was also a hosting constraint. GitHub Pages is static. Deep links have to work without a custom server. That is why article URLs use hash routes such as `#/articles/cpp-mastermind`, and why asset paths stay relative.

## Architecture & System Design

I separated facts from presentation. Every biographical fact, role summary, credential, project entry, and public link lives in `src/content.ts`. Article bodies live as Markdown in `src/articles/`. Product-document summaries live in `src/portfolio.ts`. React components in `src/App.tsx` render those sources. That split makes a wording change reviewable without hunting through JSX.

The page structure is a single-page portfolio with hash navigation: About, Experience, Skills, Projects, Technical Writing, Product Management & Product Owner Portfolio, and Contact. Opening an article replaces the homepage with a readable article view, then offers a clear path back to Technical Writing or the main portfolio.

The quality gate is `scripts/check-facts.mjs`, wired to `npm run check`. The script confirms required identity details, contact links, resume bullets, and authorization wording. It also blocks forbidden or drifted phrasing, checks the approved portraits, and, after a build, inspects the static output. TypeScript checking and the Vite production build run through `npm run build`.

The front-end stack is React 19, TypeScript, and Vite 6. Typography is self-hosted with `@fontsource/source-sans-3` and `@fontsource/source-serif-4`, so the page does not depend on a third-party font request. Portraits live in `public/`, with `object-fit: cover` and `object-position: top center` so a replacement headshot keeps the head in frame.

## Key Trade-Offs & Design Decisions

I chose a centralized content file over scattering copy across components because portfolio drift usually starts as a one-line edit that nobody rechecks. A single source of truth is slower to casually rewrite and easier to audit.

I chose an automated fact-check script over relying on memory. The script cannot know every future repository change, but it can refuse a build when required facts disappear or forbidden wording returns. That is a better default than hoping a late-night edit stays accurate.

I chose GitHub Pages over a third-party publishing platform because I want to own the canonical copy. Medium can still exist as a distribution channel. The articles themselves now live on this site.

I chose hash routing over path-based SPA routes because GitHub Pages will serve `index.html` for the site root, while a deep path can 404 unless extra fallback files are maintained. Hash routes stay shareable and static-host safe.

I kept the visual system quiet. Hiring managers do not need a cinematic intro. They need to see the work, the scope, and the evidence.

## Verification, Scope & Production Readiness

This site is live at [peter-madubueze.github.io](https://peter-madubueze.github.io). The production build is a static `dist/` folder. GitHub Pages can publish that build, and the repository also keeps a root copy of the published assets for the user-site path.

What the site claims is limited to verified material: resume facts, live product URLs for CPP Mastermind and ApexQuant Online, public GitHub repositories, and the articles and PDFs published here. Local cloud projects are described as local, validated, or prototype work when that is what the repositories actually contain. The site does not claim live AWS deployments for those repositories.

The fact-check script is a gate, not a substitute for review. If a GitHub repository changes, `src/content.ts` still has to be updated. That is a maintenance obligation, not a solved problem.

## Lessons Learned & Next Steps

The useful lesson is that a portfolio is a product with a content supply chain. If the supply chain is informal, the public page will eventually contradict the code. Centralizing facts, checking them before publish, and writing scope in plain language is less glamorous than a redesign, and more valuable.

The next step is operational, not visual: keep the fact-check rules current as repositories change, keep client names off the public page, and keep every new artifact on this domain so the work remains inspectable without a third-party login. Trust is built in the details. The simplest way to earn it is to make the public page match the public evidence.

*Tags: Portfolio, React, TypeScript, GitHub Pages, Career*
