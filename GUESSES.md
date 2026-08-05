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

## Footer (screenshot-only, no Figma source)

No Figma frame exists for the footer, and the Figma MCP plugin was unauthenticated this pass, so
every value below comes from eyeballing the provided screenshot, not a measured source:

- **Background** — reused `--neutral-1000` (pure black) as a new `--color-bg-footer` token, read
  off the screenshot as visually black rather than the site's existing `--neutral-900` (warm dark
  brown) used for section 2.
- **Link/tagline color** — reused the existing `--color-text-muted` (`--neutral-300`) token, since
  it already serves the same "muted text on dark background" role from section 2.
- **Column header color** (`PLATFORM`/`LAB`/`COMPANY`/`CONNECT`) — new token
  `--color-text-footer-label: rgba(255,255,255,0.4)`, approximated — these read dimmer than the
  links below them in the screenshot, but no pixel sample was taken.
- **Bottom-bar divider** — new token `--color-border-inverse: rgba(255,255,255,0.14)`, approximated.
- **Spacing** (column gaps, brand↔nav gap, section padding) — used the existing spacing scale
  (16/24/32/48/64px) picked to visually match the screenshot's proportions, not measured pixel
  offsets.
- **Footer logo width (80px)** — approximated from the screenshot; the asset itself is the
  existing black nav logo recolored via `filter: invert(1)` (see `assets/MANIFEST.md`), since no
  white/inverse export exists.
- **Type roles** — column titles reused the mono/uppercase/12px pattern already established by
  `.eyebrow`/nav links; links and tagline reused the existing 15px DM Sans body-text role; the
  bottom bar reused the 12px mono nav-link role with `text-transform: uppercase` added (the
  screenshot renders it in caps; the source HTML content is mixed-case).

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

## Section 3 rebuild — real "Before & After" content (this pass, node 94:17423)

**Structural deviation from Figma's fixed-height flex box.** Figma's own frame is a hard
`height: 800px` with the title + diagram flex-positioned inside it (top-anchored, with slack
space below). Per `CLAUDE.md`'s no-fixed-heights rule, this was rebuilt as: `.before-after__canvas`
gets its shape from `aspect-ratio: 3/2` (2400×1600, ≈800px tall at the 1200px container width —
proportional, not a fixed height), and the background image (`assets/background-image.png`) is
`position: absolute; inset: 0; object-fit: cover` inside that canvas — a genuine image layer, not
the element that drives the height. The title + diagram are a second absolutely-positioned layer
on top. Both overlay layers are the one case `CLAUDE.md` explicitly allows absolute positioning
for layout. Verified pixel-for-pixel against `reference/section-03-desktop-new.png` and it lines
up almost exactly (title position, label wrap points, and bottom cliff crop all match within 1-2px).

Splitting the canvas's aspect ratio from the image itself (rather than letting the image's own
intrinsic size drive the box) is deliberate: it means a differently-shaped image — e.g. the
already-supplied portrait mobile background, `assets/background-image-before-after-mobile.png`
(1024×1536 = 2:3) — can swap in at a narrower breakpoint by changing the canvas's `aspect-ratio`
in a media query, without the desktop math (padding-block, gap, column positions, all measured
against the 3:2 canvas) shifting. That breakpoint swap is intentionally not done in this pass —
see the note below.

**Dashed connector lines built in CSS, not as SVG assets.** Figma's 6 dashed-line layers are all
trivial `stroke="black" stroke-dasharray="4 4"` 1px lines. Reproduced as a `repeat-y` linear-
gradient background (`1px 8px` tile, 4px dash / 4px gap) instead of downloading/rotating an SVG
per line — visually identical, one fewer asset dependency.

**Flame/portal image: used the pre-cropped transparent export, not the raw source.**
`get_design_context`/`download_assets` returned two versions of the "ChatGPT Image..." layer — a
1536×1024 raw source with an opaque dark background, and a 384×256 transparent, tightly-cropped
version. Used the latter (`assets/flame-portal.png`) since it matches the Figma layer's own 3:2
rendered aspect ratio exactly and drops in without needing a mask.

**Six diagram-column padding-top/gap/line-length/margin values are one-off, not a scale** —
individually measured off `get_metadata` on node 94:17428 rather than approximated to a shared
rhythm; see `design/tokens.md`'s spacing table. The horizontal margins between columns are
genuinely negative (overlapping) in several places by design.

**Content oddity, not fixed:** two of the six diagram labels are identically "Build trust through
value" (Figma nodes 94:17467 and 94:17474) — left as-is per `CLAUDE.md` ("build what's there"),
but flagging it since it reads like it might be a copy oversight worth confirming with the
designer (a "before → after" diagram usually pairs 1:1 with the "Before" side's three distinct
labels).

**Desktop (≥1024px) uses the exact Figma pixel values above**, confirmed explicitly with the
requester before starting ("you have to do it on desktop first").

**Mobile/tablet (<1024px) is a deliberately simple, non-Figma-sourced layout** — there's no
mobile comp for this diagram. Per explicit direction ("make the most simple mobile version...
literally take the before and after, put it as a list with before and after and the X and V"),
it's built as one plain stacked list in DOM order (Before pill, three ✕ rows, flame graphic,
three ✓ rows, After pill), each row just an icon + label reusing `.problem__list`'s icon-then-
text pattern (`order: -1` on the icon, reset to `order: 0` at desktop where the icon belongs
*between* the label and the dashed line, not before it). The dashed connector lines are hidden
below `1024px` — they're calibrated to land on specific rock formations in the landscape
background image, which don't exist in the portrait crop. The portrait mobile background
(`assets/background-image-before-after-mobile.png`, 2:3) is now wired up via a `<picture>`
element's `<source>` swap at the same `1024px` breakpoint. Unlike desktop (where the canvas's
`aspect-ratio: 3/2` deliberately preserves extra blank canyon depth below the content, per the
note above), the mobile canvas has no `aspect-ratio` at all — it sizes to its content's natural
height, with the background image absolutely filling that box via `object-fit: cover`, since
there's no equivalent "extra depth" spec to preserve at this breakpoint.
