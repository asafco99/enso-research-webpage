# Guesses — sections 1 & 2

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
