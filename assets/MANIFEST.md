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

Sections 3 & 4 now come from a real Figma frame (`94:15081`, sub-frames `94:16327` /
`94:16443`) — the previous screenshot-only placeholders (icon-warning, icon-check,
before-after-bridge-scene, and the accordion's icon-map-pin/search/chat/shield) are
deleted along with the old markup that used them; section 3's real Before & After
content still doesn't exist in Figma yet, so it's a text-only placeholder with no image
slots.

| Slot (`data-asset`) | Section | Aspect | Desktop rendered | Source | Format | Status |
|---|---|---|---|---|---|---|
| asset-01 (Discover) | 4 | 1:1 | 204×204 | `assets/asset-01.png`, provided directly (612×612, exact 3x match for Figma's 204px layer) | PNG | resolved |
| asset-02 (Contribute) | 4 | 1:1 | 204×204 | `assets/asset-02.png`, provided directly (612×612, exact 3x match) | PNG | resolved |
| asset-03 (Grow) | 4 | 1:1 | 204×204 | `assets/asset-03.png`, provided directly (612×612, exact 3x match) | PNG | resolved |
| grid background (hori/verti, ×2 tiles) | 3 & 4 (shared) | — | full-bleed decorative | `assets/grid/hori-lines-c/d.svg`, `verti-lines-c/d.svg`, downloaded from Figma (`get_design_context` asset URLs on node 94:16443) | SVG | **not in use** — pulled from the build (see `GUESSES.md`): without Figma's radial-gradient vignette the grid read far too visible/busy against the tan background. Files kept for a future pass that reproduces the vignette properly. |

## Export notes

- Raster: 2x, WebP with PNG fallback.
- Any slot whose mobile crop differs from desktop needs a second export — noted in the
  table as a separate row.
