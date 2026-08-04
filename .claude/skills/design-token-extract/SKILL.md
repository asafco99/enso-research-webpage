---
name: design-token-extract
description: Extract colors, typography, spacing, radii and other design tokens from Figma into design/tokens.md and a matching CSS custom property file. Use this at the start of a project, whenever the user mentions design tokens, design system, variables, type scale, color palette, or spacing scale, and whenever a new value appears in a design that isn't yet in tokens.md. Also use when the user says a value "isn't in the system yet" or asks to sync tokens with Figma.
---

# Extract design tokens

The token file is the contract between the design and the code. Everything downstream
inherits its errors, so it's worth being slow here.

## Source order

1. `get_variable_defs` from the selected Figma frame — the best source, since these are
   the values the designer actually defined.
2. If the file doesn't use Figma variables, read values off the frame directly via
   `get_code` and `get_image`, and treat the result as a draft the user must confirm.
3. Ask the user for anything you can't determine. Guessing here is much worse than asking.

## Naming

Name by role, not by appearance. `--color-accent`, not `--color-orange`. `--text-muted`,
not `--gray-600`. Appearance-based names go stale the first time a color changes and
leave you with `--color-orange: #3B82F6`.

Two layers, and keep them separate:

```css
/* Primitives — raw values, no meaning */
--blue-500: #2563EB;
--neutral-900: #111111;

/* Semantic — what things are for. Components only ever use these. */
--color-accent: var(--blue-500);
--color-text-primary: var(--neutral-900);
```

## What to capture

**Color** — every fill, stroke, and background. Include the exact hex; don't normalize
`#111111` to `#000000`.

**Type** — for every text style: family, weight, size, line-height, letter-spacing.
Record line-height as a unitless ratio where possible. Note the actual rendered value
in px alongside it so it can be checked against the design.

**Spacing** — the scale in use. Write down the values that actually appear in the
design, then note which are on-scale and which are one-offs. Don't invent a tidy
scale the design doesn't follow, and don't round real values to fit one.

**Layout** — container max-width, gutter, grid columns and gap, section vertical padding.

**Other** — radii, border widths, shadows, transition durations.

## Ambiguities to resolve explicitly

Ask the user rather than deciding these silently:

- Is the 1200px container the content width, or the outer width including gutters?
  This shifts every horizontal measurement in the project by the gutter amount.
- Do section paddings collapse between adjacent sections, or stack?
- Is the type scale fixed, or should it shift responsively?

## Output

Write both files, and keep them in sync:

- `design/tokens.md` — human-readable, grouped, with a short note on anything uncertain
  and a "Needs confirmation" section at the bottom for open questions.
- `src/styles/tokens.css` — the custom properties, primitives then semantic.

Then report: how many tokens, which came from Figma variables versus measurement, and
the list of things you need confirmed. Lead with the open questions.
