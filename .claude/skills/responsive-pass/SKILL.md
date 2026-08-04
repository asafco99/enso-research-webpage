---
name: responsive-pass
description: Derive a mobile and tablet layout from a desktop-only design, where no mobile comps exist. Use whenever the user mentions mobile, responsive, breakpoints, tablet, small screens, or asks how something should behave when the viewport shrinks. Also use before shipping any section, since a desktop-only section is not finished. Always propose the layout decisions for approval before writing code — this is design work, not translation.
---

# Responsive pass

There is no mobile design. That means this is a design activity, not a translation
activity, and the decisions belong to the user. Propose first, build second.

## Step 1 — Propose, don't build

For each section, write out what changes and why. Cover:

**Stacking order.** When a two-column layout collapses, which column goes first? The
visual order on desktop is often not the right reading order on mobile. Say which
you're choosing and why.

**Type scale.** Desktop display sizes rarely survive at 390px. Propose a specific
mobile value for each text style — actual numbers, not "smaller". Prefer a discrete
mobile scale over `clamp()` for headline type where the exact size matters; `clamp()`
is fine for body copy.

**Image slots.** A 16:9 hero image at 342px wide is 192px tall and often illegible.
Propose either a different aspect ratio for mobile or a different crop, and flag it in
`assets/MANIFEST.md` as a second export needed.

**What gets dropped or simplified.** Decorative elements, background marks, and
multi-column detail often shouldn't survive. Say what you'd cut.

**Density.** Section vertical padding usually needs to come down — often to around
60–70% of desktop. Propose the values.

Present all of this as a numbered list the user can respond to item by item. Wait for
approval.

## Step 2 — Build

Breakpoints, mobile-first:

```css
/* base = mobile */
@media (min-width: 768px)  { /* tablet */ }
@media (min-width: 1024px) { /* desktop */ }
```

Use `min-width` and let the desktop layout be the enhancement, even though it was
designed first — it produces simpler CSS than overriding downward.

The container handles itself: `max-width: 1200px` with `padding-inline: var(--gutter)`
already shrinks correctly. Reduce `--gutter` at mobile (commonly 24px → 16px) rather
than adding a new rule.

Never introduce a fixed height or an absolute-positioned layout element to make a
breakpoint work. If you're reaching for one, the desktop markup is wrong and should be
fixed instead.

## Step 3 — Verify

```bash
node scripts/shot.mjs --widths 390,768,1024,1440
```

Check at every width, and specifically at the awkward points just below each breakpoint
(767px, 1023px) where layouts most often break. Look for: text overflowing, images
squashing, buttons wrapping mid-label, horizontal scroll, and elements touching the
viewport edge.

Report with the screenshots described, and list anything that needed a decision you
made on the user's behalf.
