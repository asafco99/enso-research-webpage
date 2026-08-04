# Guesses — sections 1 & 2

Values below were **not** pulled directly from `get_design_context` or a labeled source, and were
instead approximated. Everything else in these two sections came straight from Figma's measured
output (see `design/tokens.md`), so this list is short.

## 1. Hero H1 → main-asset image gap

Figma's H1 text node reports a bounding-box height of 130px, but `main-asset` starts at y=109 within
the same parent — 21px *before* the H1 box's nominal bottom edge. This isn't a real visual overlap;
it's an artifact of a Figma/Tailwind text-tightening technique (`leading-[0]` on the wrapper +
`leading-[65px]` on the inner span) that trims the font's built-in line-box padding. There's no
simple vanilla-CSS equivalent (`text-box-trim` isn't broadly supported yet).

**What I did:** flowed the image directly after the H1 with no extra margin (`margin-top: 0`),
rather than reproducing the -21px overlap.

**Effect:** section 1 renders at ~870px tall vs. the 846px spec (~2.8% over) — the only meaningful
size drift in either section. Given the brief ("spacing approximately right, don't polish"), I left
it rather than hand-tuning a negative margin to chase the exact figure. If this needs to be
pixel-exact later, the fix is a small negative `margin-top` on `.hero__asset` (~-20px), tuned by eye
against `reference/section-01-desktop.png`.

## 2. Nav logo proportions

`reference/enso-logo-black.png` is 1570×420px (ratio 3.738:1). The Figma nav-logo layer is
53×15px (ratio 3.533:1) — not an exact match, meaning the exported file likely has different
crop/whitespace than the tightly-cropped Figma thumbnail.

**What I did:** sized the `<img>` at `width: 53px; height: auto`, letting the real file's own
aspect ratio determine height (~14.2px instead of the spec's 15px) rather than stretching it to
force an exact match.

## 3. Bullet "X" icon inset

Figma specifies the icon's inset within its 24×24 red square as a percentage (~28.57% each side).
I centered the icon with flexbox instead of replicating the exact percentage inset — visually
equivalent at this size, but not sourced from a specific px value.
