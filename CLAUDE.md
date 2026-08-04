# Enso Research Drop — Landing Page

Landing page for the research drop: *The Reddit Karma Loophole — 1 Agent, 11 Subreddits, 270 Karma in a Week.*

Design source: Figma (auto-layout). Reference exports live in `reference/`.

Figma file: https://www.figma.com/design/wrpgRwxH13w8i8je0R49xO/Enso-Home-Assignment-Stage-2
File key: `wrpgRwxH13w8i8je0R49xO`

## Stack

- Plain HTML, no framework or build step.
- Vanilla CSS with custom properties. No Tailwind, no CSS framework, no component library.
- Design tokens live in `src/styles/tokens.css`, generated from `design/tokens.md`.

## The rules that matter

**Never invent a value.** Every color, font-size, line-height, letter-spacing, radius,
and spacing value must come from `design/tokens.md`. If a value you need isn't there,
stop and ask rather than picking something plausible. An invented value looks correct
in isolation and quietly breaks the system everywhere else.

**Match the reference exactly. Do not improve the design.** If the design has a 43px
gap, use 43px — don't round it to 40px to fit the scale. If something looks asymmetric
or unconventional, it's intentional. Flag it in your report if you think it's a mistake,
but build what's there.

**No fixed heights. No absolute positioning for layout.** Flow and flexbox/grid only.
Absolute positioning is allowed only for genuine overlays (badges, decorative marks)
that sit on top of a flowed element. This is what makes the mobile pass cheap instead
of a rewrite.

**Semantic HTML.** One `<section>` per design section, real heading hierarchy,
`<button>` for buttons, `<a>` for links.

## Container

```css
.container {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--gutter);
}
```

1200px is the content width (confirmed against the Figma frame: 1440px frame, content inset 120px each side).
Full-bleed backgrounds go on the `<section>`; the `.container` sits inside it.

## Missing assets

There are no exported assets yet. For any image slot, render a placeholder:

```html
<div class="asset-placeholder" data-asset="hero-agent-diagram" style="aspect-ratio: 16/9"></div>
```

Never substitute stock photography, Unsplash URLs, generated SVG illustrations, or
emoji. Log every placeholder in `assets/MANIFEST.md` with its slot name, aspect ratio,
and rendered size so the exports can be made to spec later.

## Verification

After every change, run `node scripts/shot.mjs` and compare the output in `.shots/`
against the matching file in `reference/`. Report the differences you found and fixed
before saying you're done. Don't ask me to check spacing you could have checked yourself.

## Working style

- Use plan mode for anything touching more than one file.
- Sections are built one at a time. Don't work ahead to sections I haven't asked for.
- When I give a numbered refinement list, apply all of them, then screenshot once,
  then report per-item. Don't screenshot between each item.
