# YLPI — Next.js website

A responsive implementation of the 11 screens supplied in YLPI.pdf. Built with Next.js App Router, React, TypeScript and CSS design tokens. No Tailwind dependency is required.

## Open in VS Code

1. Install Node.js 22 LTS or later.
2. Extract this ZIP, then open the `ylpi-nextjs` folder in VS Code (File → Open Folder).
3. Open Terminal → New Terminal and run:

```sh
npm install
npm run dev
```

4. Open http://localhost:3000 in your browser.

## Production and checks

```sh
npm run typecheck
npm run build
```

The project exports a static website to `out/`. Deploy this directory to a static host, or import the source into Vercel. Because this uses `output: 'export'`, `next start` is not the static preview command; use `npx serve out` after building.

## Files to edit

- `app/globals.css`: colours, fonts, spacing, responsive breakpoints.
- `components/pages.tsx`: page layouts and copy.
- `components/interactive.tsx`: navigation, filters, forms and share button.
- `lib/content.ts`: programmes, events and journal cards.
- `public/images/`: photos and logos extracted from the supplied PDF.
- `app/[[...slug]]/page.tsx`: static routes and metadata.

## Included routes

Home, About, Programmes, programme details, Events, event details, News, article details, Partners, Contact and Join. Privacy and Terms have explicit pending-approval notices because their approved text was not provided. Extra programme/event/story links have destinations, but details not present in the PDF remain proposed or pending.

## Before launch

Forms perform browser validation and show an honest preview status. They do not send, store, or email personal information. Connect `InterestForm` to an approved backend and update its success/error states before launch. Configure server-side validation, spam protection and approved consent/privacy text when adding that backend. Do not add API secrets to client components.

Programme dates, outcomes, fees, Board member details, contact details, partners and social URLs are unconfirmed in the supplied design. The About page includes six pending Board profiles and the supplied Technical Staff biographies and portraits. The event tabs reflect the provided upcoming demonstration schedule rather than claiming a live event feed.

The PDF does not expose usable font names/files. Georgia and Arial provide self-contained serif/sans fallbacks; replace `--serif` and `--sans` with licensed original fonts for an exact typographic match. Images are extracted reference assets; confirm publication rights before launch. Layout is responsive and recreated as HTML, not a screenshot.

## Validation completed

- Next.js production build and TypeScript check pass.
- Exported HTML internal links and image paths checked with no missing targets.
- Original PDF visually inspected and supplied photo/logo assets extracted and reviewed.
- Desktop/mobile browser rendering and interactive end-to-end tests could not run: the environment denied the browser's socket creation. Check the layout at 390px, 768px and 1440px in your local browser before publishing.
