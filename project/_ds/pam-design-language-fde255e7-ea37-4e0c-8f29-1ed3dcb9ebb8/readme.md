# Prasetyo Pambudi — Design Language

A personal design system for Prasetyo Pambudi, a product designer working across fintech, internal tools, and platform/enterprise products. This system captures his personal brand ("Design Language v1.0, May 2026") — the visual language he uses for his portfolio site, case studies, and design deliverables.

**Source materials provided:**
- `uploads/design system final.png` — full brand/foundations/components specimen sheet (colors, type, spacing, radius/shadow, iconography, image style, buttons, inputs, select, checkbox/radio/toggle, cards, navigation, badges/divider/pagination, tone-of-voice principles).
- `uploads/my logo.png` — logo lockup sheet (primary mark, secondary mark, icon/favicon, brand traits).

No Figma file, GitHub repo, or codebase was attached — everything here is read from those two reference images. If a Figma link or repo exists for this brand, attach it and this system can be refined against exact component code/measurements rather than the specimen sheet's rendered values.

## Content fundamentals

- **Voice:** first-person, personal ("I design with clarity and intention..."). Case-study copy also uses first person ("Redesigned early repayment flows...").
- **Tone:** calm, clear, respectful, thoughtful, human. Sentences are short and declarative.
- **Principles:** *Understand before design* (start with context, people, the real problem) · *Less, but better* (remove clutter, focus on what matters) · *Design with empathy* (center people's goals and feelings) · *Build with consistency* (predictable patterns).
- **Motto:** "Speak simply. Be honest. Add value."
- **Casing:** sentence case for body copy and headings; wide-tracked small caps/uppercase only for section eyebrows and nav labels (e.g. "01 BRAND", "LOGO USAGE").
- **No emoji.** No exclamation points. No hype language ("revolutionary", "game-changing").

## Visual foundations

- **Color:** a warm, muted palette — ink-black primary, sand/sage/sky as soft accent tones, a light warm-white page background (`#F7F4EE`) rather than pure white. Semantic colors (success/info/warning/error) are standard saturated hues used sparingly for status only.
- **Type:** Inter Variable throughout — one typeface for everything, no serif or display face. Weight does the work: 600 for display/headings, 500 for subheadings/buttons, 400 for body. Generous line-heights (body 22px on 14px type).
- **Spacing:** strict 8pt scale (4–128px) and a 12-column grid with 24px gutters.
- **Backgrounds:** flat and warm-neutral; no gradients, patterns, or textures in the UI chrome itself. Imagery (when used) is natural-light photography or simple line illustration — never bright/saturated hero gradients.
- **Imagery/illustration style:** "Natural & Minimal," "Soft Light & Calm Tones," "Simple Lines & Meaningful," "Subtle Shapes & Balance" — authentic photography with soft light, or minimal single-line illustrations. Avoid busy or artificial-looking imagery.
- **Corners:** small, consistent radii — 4/8/12/16px plus a full-round for pills/avatars/toggles. Never sharp squares, never oversized "bubbly" radii.
- **Shadows:** three soft, low-opacity elevations (sm/md/lg), all neutral ink-tinted (`rgba(17,20,24,…)`), never colored shadows.
- **Cards:** white surface, 1px hairline gray-200 border, 12px radius, sm shadow. No colored left-border accent strip.
- **Buttons:** solid ink primary, outlined secondary, underline-on-hover text links with a trailing arrow. Disabled = flat gray-200, no shadow.
- **Hover/press states:** hover darkens/lightens background slightly (no scale/bounce); press states are not distinct from hover in the source (assume a subtle darken). No skeuomorphic effects.
- **Animation:** the source shows no motion examples; treat as calm and minimal — short (120–200ms) ease-standard fades/opacity or background transitions only, never bounce/spring.
- **Borders:** hairline 1px, `--gray-200`, used for cards/inputs/dividers; ink border only on focus states.
- **Transparency/blur:** none observed in the source; not part of this brand's visual language.
- **Logo:** a circular monogram "P" mark with a small detached dot, in three lockups — primary (circle + dot), secondary (mark only, no circle), icon/favicon (circle, no dot). Always monochrome (ink on light, white on dark, ink on accent-tint).

## Iconography

- Outline icon style: 24×24px, 2px stroke, rounded caps/joins — visually matching Lucide/Feather-style icon sets, but the source provides no icon font, sprite sheet, or SVG export to copy directly.
- **Substitution:** `assets/icons/Icons.jsx` hand-authors a small set (search, arrow-up-right, check, x, chevron-down/left/right, plus, user, trash, heart, bell, list) matching the 24px/2px-stroke spec exactly. **Flag:** if this brand has a real icon library (Lucide, Feather, or custom), attach it so these can be swapped for the authentic set.
- No emoji or unicode-glyph icons are used in the source.

## Fonts

- **Inter Variable** — loaded via Google Fonts (`tokens/fonts.css`) since no font binary was attached. Google's static Inter is a faithful match to "Inter Variable" (same family). No substitution needed.

## Components

Location: `components/<group>/`. Each is a self-contained `.jsx` + `.d.ts` + `.prompt.md`, with one `@dsCard` HTML per directory.

- **Buttons** (`components/buttons/`) — `Button` (primary/secondary/text variants), `IconButton`
- **Forms** (`components/forms/`) — `Input`, `Select`, `Checkbox`, `Radio`, `Switch`
- **Cards** (`components/cards/`) — `ProjectCard`, `ProfileCard`
- **Navigation** (`components/navigation/`) — `Navbar`, `Tabs`, `Breadcrumb`
- **Other elements** (`components/misc/`) — `Badge`, `Divider`, `Pagination`

**Intentional additions:** none beyond the source's own component sheet — `Radio` and `Switch` are shown together with `Checkbox` under "Checkbox & Radio" in the source and were split into separate files for reuse, not invented.

## UI kits

- `ui_kits/portfolio/` — an interactive personal-portfolio home (`index.html`): navbar, hero, project-filter tabs, project grid, profile card, and a click-through project case-study screen. The source sheet only shows component specimens (not a full page layout), so this composition follows the documented components and copy voice rather than recreating a specific existing screen — see that folder's README for detail.

## Index

- `styles.css` — root stylesheet, imports everything in `tokens/`.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius-shadow.css`, `fonts.css`.
- `assets/` — `logo-mark-lockup.png`, `logo-primary.png`, `logo-secondary.png`, `logo-icon.png`, `icons/Icons.jsx`.
- `guidelines/` — 14 foundation specimen cards (colors, type, spacing, radius, shadow, brand values, tone of voice, logo usage, iconography) shown in the Design System tab.
- `components/` — see Components above.
- `ui_kits/portfolio/` — see UI kits above.
- `SKILL.md` — Claude Code-compatible skill wrapper for this design system.
