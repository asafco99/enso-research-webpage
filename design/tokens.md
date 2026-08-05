# Design Tokens — Enso Research Drop

> Source of truth for every value in the build. Nothing in the CSS should use a raw
> number that isn't traceable to this file. Generated/confirmed from Figma variables.

## Layout

Source for everything below: `get_design_context` on Figma frames `56:1707` (Hero / section 1) and
`56:1805` ("The problem" / section 2) — the file has no bound Figma variables
(`get_variable_defs` → `{}`), so these are direct, exact measurements off the frames, not a guess.

| Token | Value | Notes |
|---|---|---|
| `--container-max` | 1200px | **confirmed: content width.** The Hero frame is 1440px wide with its content inset exactly 120px each side (1440 − 2×120 = 1200) |
| `--gutter` | 16px, 24px from `≥768px` | mobile-first responsive pass (see below) — no longer just a carried-over note, now implemented in `tokens.css` |
| `--grid-columns` | 12 | unchanged, not re-verified this pass |
| `--grid-gap` | 24px | unchanged, not re-verified this pass |
| `--section-py` | 48px, 76px from `≥1024px` | both section 1 and section 2 use 76px top/bottom padding at desktop — off-scale one-off, kept as measured; 48px mobile/tablet value is a proposed density reduction (~63% of desktop), no mobile comp to confirm against |
| `--section-px` | 120px | horizontal section padding, both sections — matches container-max math above (desktop only; mobile/tablet use `--gutter` via `.container` instead) |

Section paddings: sections use `padding`, not `margin`, so there's no collapse question — each
section's own top/bottom padding always applies regardless of its neighbor.

## Color — primitives

Source: `reference/Brand Guidelines - Enso.png` (labeled swatches) plus exact hex values confirmed
via `get_design_context` on both frames.

| Token | Hex |
|---|---|
| `--neutral-000` | `#FAF4EC` |
| `--neutral-900` | `#1E160F` |
| `--neutral-1000` | `#000000` <!-- new: nav menu links render as pure black, distinct from --neutral-900. Measured, not rounded — flagging since it's a near-duplicate of neutral-900 and may be a design oversight rather than intentional --> |
| `--neutral-300` | `#D1D1D1` <!-- new: muted body/lede/list text on the dark section-2 background --> |
| `--accent-500` | `#C8351F` |
| `--gold-500` | `#F9D780` |
| `--green-500` | `#199F59` <!-- old section-3 placeholder checkmark, no longer referenced by anything — superseded by --green-600 below once real section-3 content landed. Left defined rather than deleted since removing it isn't this pass's job. --> |
| `--green-600` | `#51B788` <!-- new: section 3 "before-after" diagram check-icon fill, from get_design_context on node 94:17423. Distinct hex from the old --green-500 (#199F59) — the two are NOT the same green, don't conflate them. --> |
| `--tan-500` | `#EDE2C4` <!-- sections 4 background only (see correction below), from get_design_context on Figma node 94:16443 ("An AI agent that earns trust..."). Distinct from --neutral-000 (#FAF4EC) -->
| `--gold-300` | `#E2D0A1` <!-- new: section 3 before/after pill border, from get_design_context on node 94:17423 --> |

## Color — semantic

| Token | Maps to | Used for |
|---|---|---|
| `--color-bg-base` | `var(--neutral-000)` | section 1 background, section 4 process-card fill |
| `--color-bg-inverse` | `var(--neutral-900)` | section 2 background <!-- new: needed once a second, dark section exists --> |
| `--color-bg-tan` | `var(--tan-500)` | section 4 background only <!-- corrected this pass: section 3's real Figma frame (94:17423, "before-after") uses bg-[#faf4ec] — plain --color-bg-base, NOT tan. Only section 4 ("Our Process", 94:16443) uses tan. Previously documented as shared by both while section 3 was still a placeholder. --> |
| `--color-success` | `var(--green-600)` | section 3 "before-after" diagram check-icon fill <!-- corrected this pass: repointed from the old --green-500 (#199F59, unused/orphaned) to --green-600 (#51B788), confirmed via get_design_context on the real section-3 frame. --> |
| `--color-border-callout` | `var(--gold-300)` | section 3 before/after pill border <!-- new --> |
| `--color-text-primary` | `var(--neutral-900)` | heading + body copy on light backgrounds (section 1) |
| `--color-text-inverse` | `#FFFFFF` | H2 on section 2's dark background <!-- new --> |
| `--color-text-muted` | `var(--neutral-300)` | lede + list copy on section 2's dark background |
| `--color-text-nav` | `var(--neutral-1000)` | nav menu links only (section 1) — see note above on `--neutral-1000` |
| `--color-accent` | `var(--accent-500)` | italic headline accents, bullet icon fill — highlight/emphasis role |
| `--color-cta-bg` | `var(--gold-500)` | button fill (both CTA buttons) <!-- split from --color-accent: the design clearly uses two different accent colors for two different jobs --> |
| `--color-border` | `rgba(30, 22, 15, 0.4)` | button border (0.5px, on `--neutral-900` at 40% opacity) |
| `--color-bg-footer` | `var(--neutral-1000)` | footer background <!-- new, screenshot-only (no Figma frame for the footer this pass, Figma MCP auth unavailable) — see `GUESSES.md` --> |
| `--color-text-footer-label` | `rgba(255, 255, 255, 0.4)` | footer column headers (PLATFORM/LAB/COMPANY/CONNECT) <!-- new, eyeballed from the provided screenshot, not pixel-sampled or Figma-sourced --> |
| `--color-border-inverse` | `rgba(255, 255, 255, 0.14)` | footer bottom-bar divider rule <!-- new, screenshot-estimated --> |

## Typography

Families (per brand sheet, confirmed via `get_design_context`): Headings — DM Sans Regular, with a
Fraunces Italic accent span; Body — DM Sans Regular; CTA + nav — JetBrains Mono Regular. Every
letter-spacing figure below checks out against the brand sheet's stated percentages (heading -3%,
body -2%, CTA +3%) when divided by its font-size, confirming the two sources agree.

| Style | Family | Weight | Size | Line-height | Letter-spacing |
|---|---|---|---|---|---|
| Display / H1 (section 1) | DM Sans | Regular | 67px | 65px | -2.01px (-3%) |
| H1 accent (italic span) | Fraunces | Italic | 67px | 65px | -2.01px (-3%) |
| H2 (section 2) | DM Sans | Regular | 46px | 46px | -1.38px (-3%) |
| H2 accent (italic span) | Fraunces | Italic | 46px | 46px | -1.38px (-3%) |
| H3 | — n/a in sections 1–2 — | | | | |
| Body L (section 2 lede) | DM Sans | Regular | 20px | 1.4 | -0.4px (-2%) |
| Body (hero body / section 2 list) | DM Sans | Regular | 15px | 1.4 | -0.3px (-2%) |
| Caption (section 3 before/after pill + diagram labels) | DM Sans | Regular | 15px | 1.1 | -0.3px (-2%) <!-- new, from get_design_context on node 94:17423. Same size/tracking as "Body" above but a tighter 1.1 line-height instead of 1.4 — a real, distinct style, not a typo. --> |
| Body XL (section 3 subhead) | DM Sans | Regular | 24px | 1.4 | -0.48px (-2%) <!-- new, from get_design_context on node 94:17423. Color is pure black (--neutral-1000), not --color-text-primary — matches the "text-black" class in the Figma export, distinct from the H2 above it which uses --neutral-900. --> |
| Button / CTA | JetBrains Mono | Regular | 11px | 1 (`line-height: normal`/none) | 0.33px (+3%) |
| Eyebrow / label | JetBrains Mono | Bold | 12px | normal | 0.36px (+3%) | <!-- no longer used since section 3's rebuild as a placeholder — kept defined in case a future pass needs it -->
| Nav link | JetBrains Mono | Regular | 12px | normal | 0.36px (+3%) |
| H2 accent, large variant (section 3 "pipeline" / section 4 "before") | Fraunces | Italic | 48px | 46px | -1.38px <!-- new, flagged: every other accent span in the file matches its base H2 size exactly (46px/46px); this one is set to 48px in Figma while keeping the 46px line-height and the -1.38px letter-spacing computed for 46px (not recalculated to -3% of 48). Built as specified — likely a Figma inconsistency worth confirming with the designer, not treated as a mistake to silently fix. Confirmed the same 48px override is used for section 3's "pipeline" accent too, from get_design_context on node 94:17423. --> |
| Card title (section 4 process cards) | DM Sans | Regular | 32px | normal | -0.96px (-3%) <!-- new, from get_design_context on node 94:16443 --> |

## Spacing scale

Values that actually appear in the design:

`4 · 8 · 12 · 16 · 24 · 32 · 40 · 48 · 64 · 80 · 96 · 120 · 160`

One-offs (present in the design but off-scale — keep them, don't round):

| Where | Value |
|---|---|
| Section vertical padding (`--section-py`) | 76px |
| Nav logo ↔ nav menu gap | 36px |
| Nav menu item-to-item gap | 50px |
| Section-2 container gap (content column ↔ media column) | 36px |
| Section-2 bullet icon ↔ text gap | 10px |
| Section 3/4 process container gap (heading ↔ cards ↔ CTA) | 60px <!-- new, node 94:16327 / 94:16443 --> |
| Section 4 card-to-card gap | 20px <!-- new --> |
| Section 4 card padding | 30px sides / 40px bottom <!-- new: Figma nests a 30px card padding plus a further 10px inner padding (10px bottom on one wrapper, 10px inline on another) — kept as two nested paddings rather than flattened, so the numbers stay traceable to the source auto-layout --> |
| Section 4 card image ↔ title gap | 4px |
| Section 4 card title ↔ description gap | 16px |
| Section 3 title ↔ diagram gap | 36px <!-- new, node 94:17423 --> |
| Section 3 title heading ↔ subhead gap | 18px <!-- new --> |
| Section 3 diagram: before-pill left offset / top offset | 30px / 79px <!-- new: pill's position within the diagram row, measured off get_metadata on node 94:17428 --> |
| Section 3 diagram: after-pill top offset | 75px <!-- new --> |
| Section 3 diagram callout columns — padding-top (staggers the 6 labels to different heights) | col 1 "Hard to find opportunities": 30px · col 2 "Hard to earn trust": 82px · col 3 "Hard to drive pipeline": 70px · col 4 "Find the right opportunities": 20px · col 5 "Build trust through value" (a): 28px · col 6 "Build trust through value" (b): 40px <!-- new, node 94:17428 — six distinct one-off values, each column is independently offset, not a shared scale --> |
| Section 3 diagram callout — label ↔ icon ↔ line gap | col 1: 19px · cols 2–3: 15px · cols 4–6: 16px <!-- new --> |
| Section 3 diagram — dashed connector line length | col 1: 111px · cols 2–6: 69px <!-- new — col 1 sits highest (least padding-top) so its line runs longest to reach the same visual endpoint as the others --> |
| Section 3 diagram — column-to-column horizontal overlap (negative margin, sequential) | pill→col1: -20px · col1→col2: -55px · col2→col3: -45px · col3→flame: -32.5px · flame→col4: -12.5px · col4→col5: -20px · col5→col6: -20px · col6→pill: +31px <!-- new, derived from absolute x-positions in get_metadata on node 94:17428. Genuinely asymmetric/overlapping by design — not rounded to a shared value. --> |
| Section 3 flame/portal image size | 285×190px <!-- new --> |
| Section 3 before/after pill size | 90px wide, 10px padding <!-- new --> |

## Radii, borders, shadows

| Token | Value |
|---|---|
| `--radius-sm` | 4px (section-2 bullet icon box; reused for section-3 diagram icon boxes) |
| `--radius-lg` | 24px (section-4 process cards) <!-- reused as-is for the new cards; no new radius token needed --> |
| `--radius-pill` | 90px (both CTA buttons) |
| `--radius-callout` | 10px (section 3 before/after pill) <!-- new, from get_design_context on node 94:17423 — off the sm/lg/pill scale, kept as its own token since it doesn't match any existing radius --> |
| `--border-width` | 0.5px (button border only) |
| `--shadow-button` | `0 2px 0 rgba(30, 22, 15, 0.13)` <!-- new: renamed from --shadow-card since the only shadow seen so far is on buttons, not cards --> |

**Note on sections 3 & 4 (current pass):** both now come from a real Figma frame
(`94:15081`, sub-frames `94:16327` and `94:16443`) with no bound variables
(`get_variable_defs` → `{}`), same as sections 1–2 — no more screenshot-only guessing for
these two. The previous accordion-based section 4 (and its `--radius-md`/`--color-bg-raised`
tokens, sourced from an unrelated handoff component) has been deleted along with those
tokens, since nothing references them anymore.

**Section 3 rebuilt this pass** from the real Figma frame (still `94:17423` within
`94:15081`, now with actual "Before & After" content — background asset
`assets/background-image.png`, supplied directly rather than exported via
`get_design_context`). Figma's own frame is fixed at `height: 800px` and its inner
content is centered inside that fixed box (a `flex-[1_0_0]` child of the 800px frame) —
reproduced here instead as: `.before-after__canvas` holds the section's shape via
`aspect-ratio: 3/2` (2400×1600, ≈800px tall at the 1200px container width — a proportional
value, not a fixed height), with the background image itself `position: absolute; inset: 0`
inside that box (`object-fit: cover`) rather than being the normal-flowed element that
establishes the height. The title + diagram sit on top as a genuine image overlay
(`CLAUDE.md`'s exception to "no absolute positioning for layout"). Separating the canvas's
proportions from the image itself (rather than deriving one from the other) is what lets a
differently-shaped mobile background (`assets/background-image-before-after-mobile.png`,
1024×1536 = 2:3 portrait) swap in later without fighting the desktop aspect ratio — that
swap is a follow-up pass; the canvas is desktop (`3/2`) only for now.

Two further intentional deviations from the frame, both required by `CLAUDE.md`'s "no
fixed heights" rule:
- The 3 process cards are equal-height via `align-items: stretch` + `flex: 1 0 0` on the
  description text, not Figma's hard-coded `height: 329.79px` on the content column.
- Section 3's diagram columns (`h-[207px]` in Figma) are unconstrained-height flex
  columns here — several of the six labels' padding-top + content + connector-line stack
  taller than 207px (up to ~239px) even in Figma, i.e. Figma's own 207px box already
  relied on visible overflow, not a real height. Letting them size to content instead of
  clipping/forcing 207px reproduces the same visual with no fixed height.

The shared decorative grid background (reused from the hero's technique, retinted SVGs
downloaded fresh for this section) skips reproducing Figma's radial-gradient vignette
mask — pixel-inspecting the reference screenshot's corners vs. center showed the grid
visibly, uniformly present throughout, not center-weighted, so the vignette was dropped
rather than guessed at from the SVG gradient matrix. See `GUESSES.md`.

## Responsive breakpoints (mobile & tablet pass)

There is no mobile or tablet Figma comp for any section — every value below is a design
decision proposed and approved per `.claude/skills/responsive-pass`, not a measurement.
Mobile-first: base = mobile (`<768px`), `@media (min-width: 768px)` = tablet, `@media
(min-width: 1024px)` = desktop (restores every value already documented above).

| Style | Base (mobile) | Tablet (`≥768px`) | Desktop (`≥1024px`) |
|---|---|---|---|
| H1 (hero) | 36px / 38px / -1.08px, max-width 320px | 48px / 48px / -1.44px, max-width 420px | 67px / 65px / -2.01px, max-width 589px (unchanged) |
| H2 (`.section-heading`, `.problem__heading` — shared scale) | 30px / 32px / -0.9px | 36px / 38px / -1.08px | 46px / 46px / -1.38px (unchanged) |
| H2 accent, large variant (section 4 "before") | 32px | 38px | 48px (unchanged) |
| Card title (section 4) | 24px / -0.72px | 24px / -0.72px | 32px / -0.96px (unchanged) |
| Lede (section 2) | 16px / -0.32px, max-width 480px | 16px / -0.32px, max-width 480px | 20px / -0.4px, max-width 387px (unchanged) |

Layout decisions (both asked and approved via AskUserQuestion before implementation):

- **Nav**: the 3 in-page links are hidden below 768px — logo + `BOOK A CALL` only. No
  hamburger menu; the project ships no JavaScript and reintroducing it for a menu toggle
  was judged out of scope for this pass.
- **Section 2 / section 4 columns**: both stay in their stacked, single-column mobile
  form through the tablet tier and only switch to the desktop side-by-side / 3-card row
  layout at `≥1024px`. A true side-by-side fit at 768px crushes the content column /
  cards below a usable width, and there's no comp to check a bespoke tablet layout
  against.
- **Section 2 stacking order**: content (heading/lede/list) before the image — the image
  is supporting evidence for the copy, not primary content.
- **Hero asset image**: fluid `max-width` (220px → 300px → 477px) instead of a fixed
  width; the `-21px` desktop overlap margin scales down proportionally (-10px → -15px →
  -21px) with no source to check the ratio against.
- **Process card icon**: 140×140px mobile/tablet → 204×204px desktop (unchanged), a
  judgment call balancing the icon against the narrower stacked card.
- No image slot needed a second/different mobile crop — every image in scope already
  scales cleanly through its existing `aspect-ratio`/`object-fit` rule.

## Needs confirmation

1. ~~Is 1200px the content width, or the outer width including gutters?~~ **Resolved:** content width, confirmed by frame math above.
2. ~~Do adjacent section paddings stack or collapse?~~ **Resolved for sections 1–2:** moot — sections use padding, not margin, so no collapse behavior applies. Revisit if a later section relies on margin.
3. ~~`--color-bg-raised` / `--radius-md`~~ **Removed:** both were sourced from the now-deleted accordion section 4, not from Figma, and nothing references them anymore.
4. `--neutral-1000` (`#000000`, nav link color) reads as a near-duplicate of `--neutral-900` (`#1E160F`) — worth asking the designer whether this is intentional or a one-off inconsistency.
5. ~~`--gutter` (24/16px)~~ **Resolved:** implemented as part of this pass's responsive breakpoints (see above). `--grid-columns`/`--grid-gap` were not re-verified against `get_design_context` (sections 1–2 don't expose a visible multi-column grid) — still carried over unchanged.
7. Every value in the new "Responsive breakpoints" section is a proposed design decision, not a Figma measurement — flag for the designer if/when real mobile comps arrive, since several (hero asset scaling ratio, card icon size, H2 mobile scale) were genuine judgment calls with nothing to check them against.
6. The section-4 H2's 48px "before" accent (vs. 46px for the rest of the heading) — flagged above in Typography — is worth confirming with the designer.
