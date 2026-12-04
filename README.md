# Bamacon Real Estate — Website

Marketing website for [Bamacon Real Estate](https://bamaconrealestate.et), a property developer in Addis Ababa. It is a single-page React app with no backend: all content lives in typed data files inside the repo.

## Tech stack

| Area | Tool |
| --- | --- |
| UI | React 19 + TypeScript |
| Build / dev server | Vite |
| Styling | Tailwind CSS v4 (configured in `src/styles/index.css`, no `tailwind.config` file) |
| Routing | React Router |
| Animation | GSAP (ScrollTrigger, SplitText) via `@gsap/react` |
| Smooth scrolling | Lenis |
| Icons | lucide-react |
| Linting | oxlint |

## Requirements

- Node.js **20.19 or newer** (the latest LTS is recommended — `nvm use` picks it up from `.nvmrc`)
- npm (comes with Node)

## Getting started

```bash
npm install
npm start
```

Open http://localhost:5173 (Vite’s default port). If it is already taken, Vite uses the next free port and prints it in the terminal.

## Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Start the Vite dev server with hot reload on http://localhost:5173 |
| `npm run dev` | Same as `npm start` |
| `npm run build` | Type-check, then build the production site into `dist/` |
| `npm run preview` | Serve the production build locally on http://localhost:4173 to check it |
| `npm run typecheck` | Run the TypeScript compiler only |
| `npm run lint` | Lint the code with oxlint |

## Project structure

```
public/                 Static files served as-is
  images/               Project renders, floor plans, blog images (WebP)
  videos/               Compressed background videos (MP4)
src/
  main.tsx              App entry: router, global styles
  App.tsx               Route table
  data/                 All site content — edit these to change text
    projects.ts         The six projects: specs, descriptions, images, floor plans
    company.ts          Contact details, stats, values, group companies, CEO message
    posts.ts            Blog articles (structured content blocks)
    post-types.ts       Types for blog content
    blog.ts             Blog helpers: sorting, categories, related posts, dates
    navigation.ts       Main menu and route labels
  pages/                One component per route
  components/
    layout/             Header, menu, footer, preloader, cursor, page layout
    sections/           Page sections (hero, stats, journal, enquiry form…)
    project/            Sections of the project detail page
    blog/               Blog card and article renderer
    ui/                 Small reusable pieces (buttons, reveals, counters…)
  providers/            Smooth scroll and page-transition context
  hooks/                Shared hooks
  lib/                  GSAP setup and map URL helpers
  styles/index.css      Tailwind setup, design tokens (colours, fonts, easing)
```

Imports use the `@/` alias for `src/` (for example `@/data/projects`).

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/projects` | All projects, filterable by status |
| `/projects/:slug` | Project detail (slugs come from `src/data/projects.ts`) |
| `/about` | About the company |
| `/blog` | Blog index with category filters |
| `/blog/:slug` | Blog article |
| `/contact` | Contact details, enquiry form, map |

Old WordPress addresses are redirected so existing links keep working: `/<post-slug>/` → `/blog/<post-slug>`, `/about-us/` → `/about`, `/projects/mixed-use-development/` → `/projects/kazanchis`. See `src/pages/LegacyRedirect.tsx` and `src/App.tsx`.

## Editing content

- **Text, specs, contact details** — edit the files in `src/data/`. Everything is typed, so `npm run typecheck` catches mistakes.
- **Add a project** — add an entry to `projects` in `src/data/projects.ts` and put its images in `public/images/projects/`. The menu, footer, listings and detail page pick it up automatically.
- **Add a blog post** — add an entry to `posts` in `src/data/posts.ts` following the `Post` type in `src/data/post-types.ts`, and put images in `public/images/journal/`.
- **Colours and fonts** — change the tokens in the `@theme` block of `src/styles/index.css`.

## Deployment

`npm run build` produces a static site in `dist/` that can be hosted anywhere (Netlify, Vercel, Cloudflare Pages, nginx, Apache…).

**Required:** the host must serve `index.html` for every path that is not a real file (SPA fallback). Without it, refreshing a page such as `/projects/atlas` returns a 404. Examples:

- **Netlify** — add `public/_redirects` containing `/* /index.html 200`
- **Vercel** — add `vercel.json` containing `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`
- **nginx** — `location / { try_files $uri /index.html; }`

## Good to know

- **Enquiry forms** open the visitor's email app with the message pre-filled (addressed to `info@bamaconrealestate.et`). There is no server; connecting a form service later only requires changing the submit handler in `src/components/sections/InquiryForm.tsx`.
- **Blog posts are static.** They were imported once from the previous WordPress site; new posts must be added to `src/data/posts.ts`.
- **Maps** use the free Google Maps embed (no API key).
