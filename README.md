# Enso Research Drop — Claude Code starter kit

## Setup

1. Copy the contents of this folder into your project root.
2. Fill in `design/tokens.md` and `design/content.md`. Or don't — run the
   `design-token-extract` skill with your Figma frame selected and let Claude fill them,
   then check its work.
3. Fill in the two `<!-- FILL IN -->` markers in `CLAUDE.md` (stack, container definition).
4. Export your Figma frames at 2x into `reference/` as `section-01-desktop.png` etc.
5. Install the screenshot tooling:

   ```bash
   npm i -D playwright && npx playwright install chromium
   ```

6. Connect the Figma MCP server. In Figma desktop, open the file, switch to Dev Mode,
   enable the MCP server in the right sidebar, copy the URL, then add it in Claude Code.
   Verify with `/mcp` — `figma` should show as connected.

## Skills included

| Skill | Triggers on |
|---|---|
| `figma-section-build` | "build the hero", "do section 2", any implement-from-Figma request |
| `design-token-extract` | tokens, variables, type scale, color palette, spacing scale |
| `design-qa` | review, audit, "make sure it matches", "something looks off" |
| `responsive-pass` | mobile, responsive, breakpoints, tablet |

Run `/skills` in Claude Code to confirm all four are loaded.

## Layout

```
CLAUDE.md              project rules, loaded every session
.claude/skills/        the four skills
design/tokens.md       source of truth for every value
design/content.md      verbatim copy
reference/             2x Figma exports
assets/MANIFEST.md     spec for the exports you don't have yet
scripts/shot.mjs       screenshot loop
```
