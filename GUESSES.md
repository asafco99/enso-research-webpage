# Guesses

Values below were **not** pulled directly from `get_design_context` or a labeled source, and were
instead approximated. Everything else in these two sections came straight from Figma's measured
output (see `design/tokens.md`), so this list is short.

## 1. Nav logo proportions

`reference/enso-logo-black.png` is 1570×420px (ratio 3.738:1). The Figma nav-logo layer is
53×15px (ratio 3.533:1) — not an exact match, meaning the exported file likely has different
crop/whitespace than the tightly-cropped Figma thumbnail.

**What I did:** sized the `<img>` at `width: 53px; height: auto`, letting the real file's own
aspect ratio determine height (~14.2px instead of the spec's 15px) rather than stretching it to
force an exact match.

## 2. Bullet "X" icon inset

Figma specifies the icon's inset within its 24×24 red square as a percentage (~28.57% each side).
I centered the icon with flexbox instead of replicating the exact percentage inset — visually
equivalent at this size, but not sourced from a specific px value.

## Sections 3 & 4 (screenshot-only, no Figma source)

Pixel-sampled colors (green checkmark, section-4 banner bg) and calibrated font/badge sizes from
`reference/section-03/04-desktop.webp` — see `design/tokens.md`. Real guesses below:

**Red accents reused `--accent-500` instead of the raw sampled pixel.** Pixel sampling on the
italic accents / "BEFORE" / "KARMA BOOMERANG" / warning icons landed 10-15% more saturated than
`--accent-500` (#C8351F) — almost certainly webp compression, not a different intended color.
Reused the existing token for consistency rather than introducing a near-duplicate red.

**Banner border-radius (16px)** — no source to measure against; visually approximated.

**Item/icon gaps and column widths in section 3's diagram** — spacing between the 4 before/after
items and their column width (100px) is eyeballed to roughly match the reference proportions, not
measured precisely.

**Dashed connector lines and stepping-stone path (section 3) and the icon-to-icon dashed line
(section 4) were not built** — these are part of the placeholdered illustration
(`before-after-bridge-scene`, one icon placeholder per step) rather than reproduced in CSS.
*(This whole section was deleted and rebuilt this pass — see below; the note above is kept
for history.)*

## Sections 3 & 4 rebuild (real Figma frame this pass)

Both sections now come from Figma (`94:15081` / `94:16327` / `94:16443`), so most values are
exact measurements again. Card positions/widths/gaps were pixel-checked against
`reference/section-04-desktop-new.png` and match exactly (120px/507px/527px/913px/933px/1320px
edges line up in both). One real guess, now reverted:

**Grid background decoration removed.** Figma masks the shared grid-line background with a
radial gradient (SVG `radialGradient`, matrix-transformed ellipse ~117×56px centered on the
frame) that fades the grid to solid tan away from center — in practice this makes the grid read
as barely-there in the actual design. A first attempt tried reproducing the grid without that
vignette (uniform visibility, reasoning that both corners of the Figma screenshot showed some
grid), but on the built page the `E2D0A1`-on-`#EDE2C4` lines read far more visible/busy than
Figma's actual subtle result — flagged directly as looking bad. Rather than re-guess the
vignette math a second time, the grid decoration has been pulled entirely for now (flat
`--color-bg-tan` background only). The downloaded SVGs are left in `assets/grid/` (`hori/verti-
lines-c/d.svg`) in case a properly-vignetted version gets revisited later.
