# Portfolio design system

## Direction

- Genre: editorial engineering portfolio
- Character: precise, tactile, human
- World: slate paper, ink, diagrams, and healthcare workflow records
- Signature: a quiet rust accent, numbered section markers, and fine rules
- Macrostructure: one long editorial document with a portrait-led introduction, evidence-rich work, a career timeline, capability matrix, and contact hub

## Theme

- Light paper: `#F8FAFC`; raised paper: `#F1F5F9`
- Light ink: `#0F172A`; secondary ink: `#475569`; rule: `#CBD5E1`
- Light accent: `#9A3412`; accent text uses the same dark value for AA contrast
- Dark paper: `#0B0F19`; raised paper: `#0F1420`
- Dark ink: `#E2E8F0`; secondary ink: `#94A3B8`; rule: `#334155`
- Dark accent: `#FB923C`; foreground on accent: `#0B0F19`
- Surface depth uses neutral borders and short, low-opacity shadows. No colored glows or hue gradients.

## Typography and layout

- Display: Instrument Serif, 400; body: Instrument Sans, 400–600
- Content width: 80rem; page gutters: 1rem mobile, 1.25rem desktop
- Spacing follows a 4px base scale; section heads use a narrow label column and a flexible content column
- Cards use a 12px radius, controls 8px, and diagrams use square line-art geometry

## Motion and interaction

- Short surface transitions and a single draw-on entrance for SVG line art
- Pointer tilt is capped at 4 degrees and resets on pointer leave
- Reduced-motion disables draw-on and tilt transitions
- Theme follows system preference until the visitor chooses a saved light or dark preference
- Dialogs use native `<dialog>` focus handling; menus lock background scrolling and contain keyboard focus

## Content rules

- Every role, technology, project, and metric comes from the supplied resume or the existing portfolio
- Illustrative healthcare data is always labelled fictional
- Contact feedback distinguishes a copied address from a successfully delivered message
