# Manu Kaushik: Portfolio

Single-page portfolio for a frontend developer working with React and TypeScript on healthcare applications. Each section has a 3D structure assembled from one shared kit of 168 parts.

## Stack

- React 19, TypeScript, Vite, React Router
- Three.js with React Three Fiber and drei
- GSAP ScrollTrigger and Lenis for scroll motion
- Tailwind CSS with design tokens in `tokens.css`
- Vitest and Playwright, with axe for accessibility

## Develop

```sh
npm install
npx playwright install chromium firefox webkit   # once, for the browser tests
npm run dev                       # http://localhost:8080
```

## Check

```sh
npm run typecheck
npm run lint
npm test          # unit tests, then browser tests
npm run build
```

## Where things live

| Path | Contents |
|---|---|
| `tokens.css` | Colours, type, spacing and motion values for both themes |
| `src/config` | Profile details, section list and addresses |
| `src/features` | One folder per section, with its content in `data.ts` |
| `src/scenes` | The 3D layer |
| `src/motion` | Smooth scrolling and scroll reveals |
| `src/app/theme.tsx` | Theme preference. `index.html` applies it before first paint |
| `design.md` | Design decisions |
| `vercel.json` | Page addresses, caching and security headers. A test checks that it allows the script in `index.html` |

## The 3D layer

- `formations.ts` describes each structure as data.
- `Stage.tsx` reserves space for a structure and shows a still until the live one is ready.
- `stageLayout.ts` turns scroll position into where the structure stands and what it is becoming.
- `Structure.tsx` draws all 168 parts as one instanced mesh, and only while a stage is on screen.

If you change a formation or a scene colour, update the matching stills in `src/assets/stills`.

## Addresses

Sections have clean URLs such as `/about` and `/projects`. Older `/#about` links redirect. There is no contact form or server code: contact goes through `mailto:` and profile links.
