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

Sections 3 & 4 now come from a real Figma frame (`94:15081`, sub-frames `94:17423` /
`94:16443`) — the previous screenshot-only placeholders (icon-warning, icon-check,
before-after-bridge-scene, and the accordion's icon-map-pin/search/chat/shield) are
deleted along with the old markup that used them. Section 3's real "Before & After"
content landed this pass — no image placeholders left in that section.

| Slot (`data-asset`) | Section | Aspect | Desktop rendered | Source | Format | Status |
|---|---|---|---|---|---|---|
| asset-01 (Discover) | 4 | 1:1 | 204×204 | `assets/asset-01.png`, provided directly (612×612, exact 3x match for Figma's 204px layer) | PNG | resolved |
| asset-02 (Contribute) | 4 | 1:1 | 204×204 | `assets/asset-02.png`, provided directly (612×612, exact 3x match) | PNG | resolved |
| asset-03 (Grow) | 4 | 1:1 | 204×204 | `assets/asset-03.png`, provided directly (612×612, exact 3x match) | PNG | resolved |
| grid background (hori/verti, ×2 tiles) | 3 & 4 (shared) | — | full-bleed decorative | `assets/grid/hori-lines-c/d.svg`, `verti-lines-c/d.svg`, downloaded from Figma (`get_design_context` asset URLs on node 94:16443) | SVG | **not in use** — pulled from the build (see `GUESSES.md`): without Figma's radial-gradient vignette the grid read far too visible/busy against the tan background. Files kept for a future pass that reproduces the vignette properly. |
| before-after background (bridge/cliffs/spheres scene) | 3 | 3:2 (2400×1600) | 100% container width, `.before-after__canvas` height (`aspect-ratio: 3/2`) | `assets/background-image.png`, provided directly by the designer (desktop), absolutely positioned (`inset: 0; object-fit: cover`) inside the aspect-ratio canvas — not the element that establishes the canvas's height. A portrait mobile variant (`assets/background-image-before-after-mobile.png`, 2:3, 1024×1536) is committed but not wired up — out of scope for this (desktop-only) pass. | PNG | resolved |
| flame/portal graphic (center of bridge) | 3 | 3:2 (285×190 rendered) | 285×190 | `assets/flame-portal.png`, downloaded from Figma's export (`get_design_context` node 94:17423 → "ChatGPT Image..." layer) — the pre-cropped/transparent variant, not the 1536×1024 raw source | PNG | resolved |
| diagram check icon (×3) | 3 | 1:1 | 24×24 box, ~13.8×10.3px glyph | `assets/icon-check.svg`, downloaded from live Figma export this pass | SVG | resolved |
| diagram ✕ icon (×3) | 3 | 1:1 | 24×24 box, ~11.5px glyph | reuses the existing `assets/icon-x.svg` from section 2 — confirmed byte-identical against Figma's export for this node, not a new asset | SVG | resolved |

| Slot (`data-asset`) | Section | Aspect | Desktop rendered | Source | Format | Status |
|---|---|---|---|---|---|---|
| footer logo | Footer | 3.53:1 (matches nav logo) | 80×~21px | `reference/enso-logo-black.png`, recolored white via CSS `filter: invert(1)` | PNG (filtered) | **temporary** — no true white/inverse export of the wordmark exists yet; flip the filter for a real asset when one is exported. |

Footer built from a provided screenshot only — no Figma frame or MCP access this pass (Figma
plugin unauthenticated). Content/links match the exact HTML supplied; colors, sizes, and gaps are
visually calibrated against the screenshot rather than pixel-sourced. See `GUESSES.md`. The
bottom-of-page castle/dragon illustration and the floating "WE'RE HIRING" badge shown in the
screenshot were intentionally left out of this pass — deferred per instruction.

## Export notes

- Raster: 2x, WebP with PNG fallback.
- Any slot whose mobile crop differs from desktop needs a second export — noted in the
  table as a separate row.
