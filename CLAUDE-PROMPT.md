# Claude Code continuation prompt

You are continuing an existing Science Olympiad Explorer project. Read this file, `README.md`, `docs/CONTENT-VERIFICATION.md`, and all files under `src/` before making changes.

## Critical source inventory

The two source PDFs contain:

- 2027 Elementary collection: **12 event sheets**, including **Barge Building on PDF page 4**.
- 2026 WOSO collection: **18 event sheets**.
- Total: **30 event-version records** and **20 unique event names**.
- Ten event names are shared by both collections and must remain separate year-specific versions.

Do not revert to the earlier incorrect count of 11 events in the 2027 document. The complete 2027 list and PDF page ranges are in `docs/CONTENT-VERIFICATION.md` and `src/data/events.ts`.

## Current application

The project uses React, TypeScript, Vite, React Router, Tailwind CSS v4, Three.js, React Three Fiber, Drei and Lucide React. It uses HashRouter to support static GitHub Pages hosting. A deployment workflow is included in `.github/workflows/deploy.yml`.

## Development requirements

1. Preserve both collections and all 30 event-version records.
2. Do not merge events with the same name across years.
3. Keep source document names and PDF page references visible.
4. Do not invent missing event requirements, scoring, time limits or rules.
5. Treat event summaries as introductions, not substitutes for original rules.
6. Preserve known verification warnings in the event data and documentation.
7. Do not redistribute the supplied PDFs or copied diagrams without checking permissions.
8. Do not claim official organizational ownership or endorsement without written authorization.
9. Keep all visitor-facing content read-only.
10. If adding Supabase, implement authentication, role authorization and PostgreSQL Row Level Security; never expose secret/service-role keys in browser code.

## Next implementation tasks

- Review and verify all 30 event records against the two source PDFs.
- Improve each event page with accurately extracted event sections: description, participants, time, must-bring, may-bring, prohibited items, provided materials, procedures, scoring, tie-breakers and resources.
- Add a season-aware study-resource library.
- Add event version comparison only for event names present in both collections.
- Add a real Supabase backend only after defining and testing the security model.
- Test local development, production build, route behavior and GitHub Pages deployment.

First inspect the code and report any factual, accessibility, security or build issues. Then implement the next task in small, testable steps.
