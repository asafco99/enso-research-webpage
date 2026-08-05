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
| `--gutter` | 24px | 16px below 768px (unchanged, not re-verified this pass) |
| `--grid-columns` | 12 | unchanged, not re-verified this pass |
| `--grid-gap` | 24px | unchanged, not re-verified this pass |
| `--section-py` | 76px | both section 1 and section 2 use 76px top/bottom padding — off-scale one-off, kept as measured |
| `--section-px` | 120px | horizontal section padding, both sections — matches container-max math above |
| `--section-py-mobile` | | still unconfirmed — no mobile comps yet, out of scope for this pass |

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
| `--green-500` | `#199F59` <!-- section 3 (old, now deleted): checkmark fill, no longer used but left defined since it isn't tied to any specific section --> |
| `--tan-500` | `#EDE2C4` <!-- new: sections 3 & 4 background, from get_design_context on Figma nodes 94:16327 (placeholder) / 94:16443 ("An AI agent that earns trust..."). Distinct from --neutral-000 (#FAF4EC) --> |

## Color — semantic

| Token | Maps to | Used for |
|---|---|---|
| `--color-bg-base` | `var(--neutral-000)` | section 1 background, section 4 process-card fill |
| `--color-bg-inverse` | `var(--neutral-900)` | section 2 background <!-- new: needed once a second, dark section exists --> |
| `--color-bg-tan` | `var(--tan-500)` | sections 3 & 4 background <!-- new, replaces the removed --color-bg-raised now that the old accordion section-4 (its only consumer) is deleted --> |
| `--color-success` | `var(--green-500)` | unused — kept defined, was section-3's old checkmark icon color <!-- section 3 was rebuilt as a placeholder this pass; token left in place in case a future pass reintroduces before/after iconography --> |
| `--color-text-primary` | `var(--neutral-900)` | heading + body copy on light backgrounds (section 1) |
| `--color-text-inverse` | `#FFFFFF` | H2 on section 2's dark background <!-- new --> |
| `--color-text-muted` | `var(--neutral-300)` | lede + list copy on section 2's dark background |
| `--color-text-nav` | `var(--neutral-1000)` | nav menu links only (section 1) — see note above on `--neutral-1000` |
| `--color-accent` | `var(--accent-500)` | italic headline accents, bullet icon fill — highlight/emphasis role |
| `--color-cta-bg` | `var(--gold-500)` | button fill (both CTA buttons) <!-- split from --color-accent: the design clearly uses two different accent colors for two different jobs --> |
| `--color-border` | `rgba(30, 22, 15, 0.4)` | button border (0.5px, on `--neutral-900` at 40% opacity) |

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
| Caption | — n/a in sections 1–2 — | | | | |
| Button / CTA | JetBrains Mono | Regular | 11px | 1 (`line-height: normal`/none) | 0.33px (+3%) |
| Eyebrow / label | JetBrains Mono | Bold | 12px | normal | 0.36px (+3%) | <!-- no longer used since section 3's rebuild as a placeholder — kept defined in case a future pass needs it -->
| Nav link | JetBrains Mono | Regular | 12px | normal | 0.36px (+3%) |
| H2 accent, large variant (section 4 "before") | Fraunces | Italic | 48px | 46px | -1.38px <!-- new, flagged: every other accent span in the file matches its base H2 size exactly (46px/46px); this one is set to 48px in Figma while keeping the 46px line-height and the -1.38px letter-spacing computed for 46px (not recalculated to -3% of 48). Built as specified — likely a Figma inconsistency worth confirming with the designer, not treated as a mistake to silently fix. --> |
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

## Radii, borders, shadows

| Token | Value |
|---|---|
| `--radius-sm` | 4px (section-2 bullet icon box) |
| `--radius-lg` | 24px (section-4 process cards) <!-- reused as-is for the new cards; no new radius token needed --> |
| `--radius-pill` | 90px (both CTA buttons) |
| `--border-width` | 0.5px (button border only) |
| `--shadow-button` | `0 2px 0 rgba(30, 22, 15, 0.13)` <!-- new: renamed from --shadow-card since the only shadow seen so far is on buttons, not cards --> |

**Note on sections 3 & 4 (current pass):** both now come from a real Figma frame
(`94:15081`, sub-frames `94:16327` and `94:16443`) with no bound variables
(`get_variable_defs` → `{}`), same as sections 1–2 — no more screenshot-only guessing for
these two. The previous accordion-based section 4 (and its `--radius-md`/`--color-bg-raised`
tokens, sourced from an unrelated handoff component) has been deleted along with those
tokens, since nothing references them anymore.

Two intentional deviations from the frame, both required by `CLAUDE.md`'s "no fixed
heights" rule:
- The 3 process cards are equal-height via `align-items: stretch` + `flex: 1 0 0` on the
  description text, not Figma's hard-coded `height: 329.79px` on the content column.
- Section 3's placeholder frame is fixed at `height: 800px` in Figma; the built section
  sizes to its actual (shorter) content instead, since it's explicitly temporary.

The shared decorative grid background (reused from the hero's technique, retinted SVGs
downloaded fresh for this section) skips reproducing Figma's radial-gradient vignette
mask — pixel-inspecting the reference screenshot's corners vs. center showed the grid
visibly, uniformly present throughout, not center-weighted, so the vignette was dropped
rather than guessed at from the SVG gradient matrix. See `GUESSES.md`.

## Needs confirmation

1. ~~Is 1200px the content width, or the outer width including gutters?~~ **Resolved:** content width, confirmed by frame math above.
2. ~~Do adjacent section paddings stack or collapse?~~ **Resolved for sections 1–2:** moot — sections use padding, not margin, so no collapse behavior applies. Revisit if a later section relies on margin.
3. ~~`--color-bg-raised` / `--radius-md`~~ **Removed:** both were sourced from the now-deleted accordion section 4, not from Figma, and nothing references them anymore.
4. `--neutral-1000` (`#000000`, nav link color) reads as a near-duplicate of `--neutral-900` (`#1E160F`) — worth asking the designer whether this is intentional or a one-off inconsistency.
5. `--gutter` (24/16px) and `--grid-columns`/`--grid-gap` were not re-verified against `get_design_context` this pass (sections 1–2 don't expose a visible multi-column grid) — still carried over from the earlier session unchanged.
6. The section-4 H2's 48px "before" accent (vs. 46px for the rest of the heading) — flagged above in Typography — is worth confirming with the designer.
