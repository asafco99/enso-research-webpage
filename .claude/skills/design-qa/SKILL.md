---
name: design-qa
description: Audit built UI against the design tokens and the Figma reference — catches invented values, hardcoded colors, fixed heights, absolute positioning, stock imagery, and visual drift from the reference PNG. Use this after any section is built or refined, whenever the user asks to review, check, audit, QA, or "make sure it matches", and before declaring any section finished. Also use when the user says something "looks off" but can't say what.
---

# Design QA

Two passes: a mechanical one that a script can mostly do, and a visual one that needs
you to actually look. Run both. The mechanical pass catches the errors that compound;
the visual pass catches the ones that matter to the person looking at the page.

## Pass 1 — Mechanical

Scan the CSS and markup for:

| Check | What you're looking for |
|---|---|
| Hardcoded color | Any hex, `rgb()`, or `hsl()` outside `tokens.css` |
| Off-token size | Any `px` font-size, or spacing value not in the scale |
| Fixed height | `height:` on a layout element (not icons/avatars) |
| Layout absolute | `position: absolute` used for layout rather than a genuine overlay |
| Magic number | Negative margins, odd offsets, `calc()` correcting for something |
| Foreign imagery | Unsplash/placeholder-service URLs, stock photos, emoji as icons |
| Non-semantic markup | `<div>` acting as a button, heading levels skipped, no landmarks |
| Overflow risk | `white-space: nowrap` on content text, fixed `width` on text blocks |

`grep` for these rather than reading every file. Report the file and line for each hit.

## Pass 2 — Visual

Screenshot and compare against the reference:

```bash
node scripts/shot.mjs
```

Look at the two images side by side and check, in this order:

1. Overall section height and vertical padding
2. Container edges — do the leftmost and rightmost elements align to the same x?
3. Vertical rhythm between major blocks
4. Type size, weight, and — importantly — **where the lines break**. Matching sizes
   with different wrap points still reads wrong.
5. Optical alignment: things that should look aligned, not just be aligned
6. Detail: radii, border weight, icon size, button padding

## Reporting

Produce a numbered list, worst first, and **do not auto-fix**. The user decides what's
a bug and what's an intentional deviation. Format each as:

```
3. Hero subhead line-height is 1.6, tokens.md says 1.45  [src/sections/hero.css:24]
   → fix: use var(--leading-snug)
```

Separate the list into:

- **Violations** — measurably wrong against tokens or reference
- **Judgment calls** — things that differ but might be intentional
- **Questions** — where the reference is ambiguous and you couldn't tell

If everything passes, say so plainly and briefly. Don't manufacture findings to seem
thorough; a clean report is a useful signal and padding it destroys that.
