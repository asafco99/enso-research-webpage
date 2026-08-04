# Asset Manifest

Every image slot in the build renders as a placeholder until a real export exists.
This is the spec for those exports — the aspect ratio and rendered size are what the
layout has already reserved, so exports made to these numbers will drop in without
shifting anything.

| Slot (`data-asset`) | Section | Aspect | Desktop rendered | Mobile rendered | Format | Status |
|---|---|---|---|---|---|---|
| nav logo | 1 | 3.53:1 (Figma) / 3.74:1 (file) | 53×~14px | — | PNG (`reference/enso-logo-black.png`, pre-existing) | resolved |
| hero main-asset | 1 | 477:377 | 477×377 | — | PNG (`reference/main-asset.png`, pre-existing, exact 2x match) | resolved |
| problem-image | 2 | 586:416 | 582×413 | — | PNG (`assets/problem-image.png`, downloaded from live Figma export this pass) | resolved |
| bullet X icon (×3) | 2 | 1:1 | 24×24 box, ~11.5px glyph | — | SVG (`assets/icon-x.svg`, downloaded from live Figma export this pass) | resolved |

No placeholders were needed for sections 1–2 — every image slot resolved to a real asset, either
already committed in `reference/` or downloaded directly from Figma's export URLs (see
`GUESSES.md` for the two spots where the real file's proportions didn't exactly match Figma's
stated layer dimensions).

Sections 3–4 have no Figma source (screenshot-only), so every illustration/icon is a placeholder:

| Slot (`data-asset`) | Section | Aspect | Desktop rendered | Format | Status |
|---|---|---|---|---|---|
| icon-warning (×4) | 3 | 1:1 | 24×24 | SVG/PNG | needed |
| icon-check (×4) | 3 | 1:1 | 24×24 | SVG/PNG | needed |
| karma-boomerang-icon | 3 | 210:165 | 210×165 | PNG/WebP | needed |
| before-after-bridge-scene | 3 | 1415:300 | full-width | PNG/WebP | needed |

Section 4 was rebuilt as an accordion (handoff component from a different project, no Figma
frame — see `design/tokens.md` note). It reuses the icons above at chip size instead of needing
new exports:

| Slot (`data-asset`) | Section | Aspect | Desktop rendered | Format | Status |
|---|---|---|---|---|---|
| icon-map-pin (Understands the community) | 4 | 1:1 | 20×20 in 44×44 chip | SVG (existing) | resolved |
| icon-search (Finds conversations) | 4 | 1:1 | 20×20 in 44×44 chip | SVG (existing) | resolved |
| icon-chat (Contributes answers) | 4 | 1:1 | 20×20 in 44×44 chip | SVG (existing) | resolved |
| icon-shield (Earns trust) | 4 | 1:1 | 20×20 in 44×44 chip | SVG (existing) | resolved |

## Export notes

- Raster: 2x, WebP with PNG fallback.
- Any slot whose mobile crop differs from desktop needs a second export — noted in the
  table as a separate row.
