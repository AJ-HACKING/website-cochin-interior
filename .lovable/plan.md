# COCHIN INTERIOR — Lovable build audit and merge proposal (no edits made)

Scope note: the screenshot PDF you mention is not among this project's uploads (only the ZIP, reel, two logo files and the visual-content markdown are present), so nothing below is checked against it. The AI Studio code is not in this project either; the target roles in section D are inferred.

## A. Current inventory (from code read this turn)
- Stack: TanStack Start + React 19 + TypeScript + Tailwind 4 on Vite (the original ZIP was Next.js; it was adapted, not ported verbatim). No database, sign-in, server endpoints or external services.
- Routes (8): /, /services, /projects, /inspiration, /about, /process, /materials-quality, /contact. Each has its own title, description, OG title/description and canonical pointing at https://cochininterior.in.
- Content hub: `src/content/site.ts` holds company contacts (exact), 4 capabilities, 4 approved service groups (exact list), 6 process steps, 18 inspiration records, 1 before/after pair, empty `projects` array.
- Header: logo + 5 nav links + Start a project; mobile menu toggled by state. Logo uses the transparent master PNG (`cochin-interior-master-logo.png.asset.json`, 1728×356). The older green-field logo pointer still exists but is unused.
- Before/After: native range slider (keyboard-accessible), "Illustrative reference — not a COCHIN INTERIOR project" flag shown when `isReference` is true; section copy also discloses it. The one pair is generated imagery.
- Projects: truthful "archive in preparation" placeholder; auto-switches to a grid once real records are added.
- Inspiration: 18 distinct local .webp files with category filter; labelled as reference.
- Process / Materials & Quality: general, claim-free copy; no specifications.
- Video: uploaded reel (1080×1920, ~40 s) via CDN pointer, poster frame, controls, muted, no autoplay attribute, preload=metadata.
- Contact form: client-side validation only. Submitting shows a local "Enquiry prepared" message. It sends nothing — confirmed in code.
- Mobile bar: Call (+91 98951 82659), WhatsApp, Enquire.
- SEO: robots.txt and sitemap.xml list the 8 production URLs; ProfessionalService structured data on home. No og:image anywhere.
- Dependencies: template set incl. many unused UI packages (recharts, cmdk, vaul, embla, etc.); none added for this site.
- Ledger pending: contact delivery, cutover/domain, final verification marked in progress.
- Untested this turn: rendering, video playback, slider touch drag, overflow. Earlier turns reported desktop/390px checks passing; not re-run.

## B. Worth borrowing into AI Studio
1. `src/content/site.ts` data model (contacts, services, process, three separated collections with `isReference`).
2. Transparent master logo PNG and favicon.
3. Reel + poster and the vertical video section pattern.
4. Before/After slider component + disclosure flag.
5. Projects placeholder logic (empty-state → grid).
6. Contact form field set and validation rules (as UI only).
7. Mobile Call/WhatsApp/Enquire bar.
8. 18 inspiration images (only after provenance decision, see E).
9. Per-page titles/descriptions, sitemap, robots, structured data.

## C. Do not borrow
- Lovable-specific files: `.lovable/*`, asset `.asset.json` pointers (resolve only on this project), router tree, `src/server.ts`, error reporting, vite config.
- Unused template UI packages.
- Global `styles.css` wholesale — it would fight AI Studio's calmer system; lift tokens only.
- The "Enquiry prepared" confirmation as a final behaviour — it can mislead visitors if shipped live.
- The old green-field logo file.

## D. Interchange map
```text
Lovable item                  -> AI Studio role                 Method
site.ts                       -> single content/config module   copy + adapt imports
master logo PNG, favicon      -> header/footer brand asset      export file
reel mp4 + poster jpg         -> media folder / video section   export file (download from CDN)
VideoSection                  -> section component              re-implement markup
BeforeAfterSlider + CSS       -> reusable component             copy, restyle
ProjectPlaceholder/Grid       -> projects page logic            copy logic
InspirationGallery + 18 webp  -> inspiration page               copy + files
ContactForm fields            -> contact page                   copy; delivery new
MobileActions                 -> layout-level mobile bar        copy
route head metadata           -> framework metadata API         re-implement
robots.txt / sitemap.xml      -> public/                        copy, confirm URLs
```

## E. Risks
- Provenance: all 18 inspiration images and the before/after pair are AI-generated in this project; licensing is yours to use but they must stay labelled as reference, never as work.
- Claims: page copy reviewed shows no stats/awards/warranties; AI Studio copy must be re-checked against the same rules after merge.
- Contact form sends nothing; visitors get no delivery.
- SEO: no share image; canonicals hard-code production domain while the site is unpublished; sitemap lacks lastmod; areaServed only "Kerala".
- Video ~10 MB; no smaller mobile rendition.
- Responsive behaviour not re-verified this turn; component CSS from Lovable may clash with AI Studio breakpoints.
- Asset pointers will break if copied as-is.

## F. Minimal sequence (future, not now)
1. You supply the AI Studio code (ZIP or project access) and the PDF.
2. Diff AI Studio content against site.ts rules; fix any unsupported claims.
3. Export files: logo, favicon, reel, poster, 18 webp, before/after pair, site.ts, robots, sitemap.
4. Copy portable components (slider, projects placeholder, gallery, mobile bar, form UI) and restyle to AI Studio tokens.
5. Re-implement framework-bound parts: metadata, routing, video section wiring.
6. Decide contact delivery (later, separate approval).
7. Desktop/mobile QA, then publishing and domain only when you approve.

## G. Needed from you
- AI Studio source (ZIP or project name if in this workspace) and the screenshot PDF.
- Confirmation whether AI-generated inspiration images may be reused.
- Whether the reel should get a lighter mobile version.
- Eventually: real project photos and details; preferred enquiry destination.
