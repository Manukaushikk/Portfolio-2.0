# Portfolio design system

**Idea: one kit of parts.** Every 3D structure on the page is assembled from the same 168 boxes, the way the interfaces in the work are assembled from reusable components. Scrolling takes one structure apart and builds the next.

All values live in `tokens.css`. Components never contain their own colours.

## Colour

| Role | Token | Dark: forest architecture | Light: warm editorial |
|---|---|---|---|
| Primary background | `--bg` | `#111715` | `#F4F2EC` |
| Secondary background | `--bg-2` | `#19221F` | `#EAE8DF` |
| Elevated surface | `--surface` | `#222D28` | `#FFFFFF` |
| Primary text | `--fg` | `#E8EDE7` | `#202923` |
| Secondary text | `--fg-2` | `#A3B2A7` | `#66736A` |
| Primary accent | `--accent` | `#A6CDB7` | `#527C68` |
| Secondary accent | `--accent-2` | `#B99573` | `#A47755` |
| Border | `--line` | `#344139` | `#D8D9CE` |

On the light background, secondary text measures 4.44:1 and the accent 4.22:1, just under the 4.5:1 that WCAG AA asks of small text. Small text therefore uses `--muted` (`#5A675D`) and `--accent-text` (`#446D59`). Use the palette values for fills, large text and graphics.

The two themes use different materials as well as different colours: matte plaster in low sun for light, satin metal under cool light for dark. Settings are in `src/scenes/palette.ts`.

## Type and layout

- One variable family, Archivo, self-hosted. Display text uses its expanded width (`--display-stretch`).
- Headings say something specific. No labels above headings, no tracked capitals.
- Spacing follows a 4px grid with 8px steps. Corners are 4px on controls and 10px on surfaces.
- Each structure stands in a reserved `Stage`, so it never covers text. The hero shadow falling across the name is the one deliberate overlap.

## Motion

- Structures reassemble as their stage scrolls into view. Parts near the pointer open like a responsive facade.
- Headings rise once, blocks settle once, and the phone captures in Projects shift slightly against the desktop ones.
- Reduced motion, no WebGL 2, data saver or under 4 GB of memory: still renders replace the live scene.
- The 3D engine loads once the page is idle. Touch devices wait for the first scroll or tap.

## Content

Facts come from `public/pdfs/Manu_CV.pdf`. Client projects are described without screens or links because the work is private. Skills carry no scores, and all seven towers in the skills structure are the same height for that reason.
