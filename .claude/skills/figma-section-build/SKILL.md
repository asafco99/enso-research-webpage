---
name: figma-section-build
description: Build a landing page section from a Figma frame, with a screenshot-verification loop against the design reference. Use this whenever the user asks to build, implement, code, translate, or rebuild a section, hero, frame, or block from Figma — including short requests like "build section 3", "do the hero", or "now the second one". Also use when redoing a section that already exists. Do not skip this skill just because the request sounds simple; the verification loop is the whole point.
---

# Build a section from Figma

The goal is fidelity, not speed. A section that renders in one pass but is 12px off
everywhere costs more to fix than one built carefully with a verification loop.

## Before writing any code

1. Read `design/tokens.md`. This is the source of truth for every value you will use.
2. Read `assets/MANIFEST.md` so you know which image slots already have conventions.
3. Get the Figma frame. Ask the user to select it in Figma, then pull it:
   - `get_image` — the visual truth. Look at it.
   - `get_code` — structural hints only. **Treat this as a suggestion, never as output.**
     It will contain wrapper divs that exist for Figma's benefit, class names derived
     from layer names, and occasional absolute positioning. Read it to understand
     nesting and auto-layout direction, then write your own markup.
   - `get_variable_defs` — cross-check against `design/tokens.md`. If they disagree,
     stop and ask which is right rather than picking one.
4. Check `reference/` for a PNG export of this section. If there isn't one, ask for it.

## Plan before building

Write out the layout skeleton in prose or as a comment block first — the section
wrapper, the container, the direct children and their layout mode, and the grid or
flex behaviour of each. Confirm it before writing CSS. Getting the structure wrong is
the expensive mistake; getting a padding value wrong is a one-line fix.

Name things by role, not by appearance or by Figma layer name: `.hero__claim`, not
`.big-text` or `.frame-427`.

## While building

- Every value comes from a token. If you need one that doesn't exist, stop and ask.
- Auto-layout maps to flexbox. Figma's "gap" is `gap`. Figma's padding is `padding`.
  Figma's "fill container" is `flex: 1` or `width: 100%`; "hug contents" is the default.
- No fixed heights. If the design shows a 480px tall block, that height comes from its
  content and padding — reproduce those, not the height.
- Real copy from `design/content.md`. Never paraphrase, never lorem. Wrong line lengths
  produce wrong wrap points, which makes the composition read wrong even when every
  number is right.
- Image slots get placeholders per `CLAUDE.md`, logged in the manifest.

## Verify before reporting done

Run the screenshot script and actually look at the result next to the reference:

```bash
node scripts/shot.mjs --section <n>
```

Compare deliberately, in this order — earlier items being wrong makes later ones
look wrong too:

1. Section height and vertical padding
2. Container width and horizontal alignment of the leftmost/rightmost elements
3. Vertical rhythm — the gaps between the major blocks
4. Type: size, weight, line-height, and where lines break
5. Colors
6. Detail: radii, borders, icon sizes, button padding

Fix what you find, re-shoot, and repeat until the differences are things you can't
resolve without a design decision.

## Report

Tell the user:

- What you built
- What you fixed during verification (briefly — "hero padding was 96, reference reads 120")
- **Anything you had to guess**, called out explicitly
- Any placeholder assets added
- Any point where the reference was ambiguous and you made a judgment call

The guesses and judgment calls are the most valuable part of the report. Don't bury them.
