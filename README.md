# Science Olympiad Explorer

A GitHub-ready React + Vite + TypeScript website starter built from the two PDFs supplied in this project conversation.

## Corrected source inventory

After inspecting the original pages, the correct counts are:

- **2027 Elementary collection:** 12 event sheets. Page 4 is **Barge Building**, which was missing from an earlier summary.
- **2026 WOSO collection:** 18 event sheets.
- **Total:** 30 event-version entries and 20 unique event names (10 names are shared across collections).

The source PDFs are not included in this repository. Keep local working copies in `docs/source/` if needed. Do not commit or redistribute the PDFs, diagrams, logos or long copied passages unless the relevant rights holder has authorized that use.

## Features in this starter

- Responsive science-themed homepage with a decorative 3D orbital scene.
- Separate 2026 and 2027 collection pages.
- Event explorer with text search, year filter and subject-category filter.
- Individual event detail pages with source-document and page-range references.
- Basic side-by-side comparison for shared event names.
- Resources page with document attribution and permissions reminder.
- Hash-based routing so page refreshes work on static GitHub Pages hosting.
- GitHub Actions workflow for automatic GitHub Pages deployment.

## Important content limitations

This is a **prototype**, not an officially authorized organization website. Do not call it official or publish it as operated/endorsed by any Science Olympiad organization without written authorization.

Event descriptions are concise paraphrases. They do not reproduce every rule, permitted item, scoring detail or safety provision. The original event sheets remain the authority. Check each `pageRange` in `src/data/events.ts` against the relevant PDF before public use.

Known source issues intentionally flagged in the data:

- 2027 Rock Hound has different note-sheet dimensions stated on PDF pages 15 and 16. Obtain organizer clarification.
- 2027 Grasp a Graph sheet is labeled 2023.
- 2026 Grasp a Graph sheet is labeled 2024.
- Some event sheets in the 2026 collection carry different source organizations or older internal edition labels.
- Some 2026 event parameters are marked “See rule sheet” rather than inferred.

## Run locally

Install Node.js 22 LTS (or a currently supported Vite-compatible Node version), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Build and type-check:

```bash
npm run typecheck
npm run build
npm run preview
```

## Upload to GitHub

1. Create a **public** GitHub repository. For a project site, name it `science-olympiad-website`. For a root user site, name it exactly `YOUR-USERNAME.github.io` (replace with your GitHub username). GitHub Free requires a public repository for GitHub Pages.
2. Extract this ZIP locally.
3. In the project folder, run:

```bash
git init
git add .
git commit -m "Initial Science Olympiad website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/science-olympiad-website.git
git push -u origin main
```

4. In GitHub, open **Settings → Pages**.
5. Under Build and deployment, choose **GitHub Actions** as the source.
6. Open **Actions** and wait for the workflow named “Deploy Science Olympiad site to GitHub Pages” to finish.

The included workflow builds Vite with the correct repository subpath and deploys the `dist/` folder.

## Free website address

For repository `science-olympiad-website`, the default address will be:

`https://YOUR-USERNAME.github.io/science-olympiad-website/`

For a repository named `YOUR-USERNAME.github.io`, the address will be:

`https://YOUR-USERNAME.github.io/`

Replace `YOUR-USERNAME` with your GitHub username. The included workflow automatically selects the correct Vite base path for either repository type. GitHub Pages also supports a custom domain you already own, but purchasing a new `.com` or other custom domain is not included in the free setup.

## Optional Cloudflare Pages deployment

You can also connect the GitHub repository to Cloudflare Pages and use its free `*.pages.dev` address. For Vite, use:

- Build command: `npm run build`
- Build output directory: `dist`

If deploying from a Cloudflare Pages project root, set `VITE_BASE_PATH=/` as a build environment variable.

## Supabase is not connected yet

The initial website is static and reads event information from `src/data/events.ts`. A Supabase client dependency is included for a later backend phase, but no database, public writes or administrator login are activated in this starter. Do not expose secret keys in frontend environment variables. Before enabling any admin system, design and test authentication, role checks and Row Level Security policies.

## Main files

```text
src/
  components/       Shared navigation, cards and 3D scene
  data/             2026/2027 programs and event records
  pages/             Home, events, event detail, compare, resources
  types/             TypeScript data contracts
  App.tsx            Routes
  main.tsx           Application entry point
  index.css          Responsive design system
.github/workflows/
  deploy.yml          Automatic GitHub Pages deployment
docs/
  README.md           Source and verification notes
```

## Before public release

- Obtain authorization for official branding and representation.
- Verify all rule details against the relevant rule sheets.
- Confirm reproduction rights for source content and images.
- Add privacy and accessibility notices appropriate to the site operator.
- If adding Supabase, implement and test Row Level Security before exposing data.
