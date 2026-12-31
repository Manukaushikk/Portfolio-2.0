# Manu Kaushik — Portfolio

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

The personal portfolio of Manu Kaushik, a frontend developer with a focus on healthcare applications. It is a single-page React application that presents work experience, a healthcare case study, personal projects, skills, education and a contact form, in light and dark themes.

The site has no backend of its own. Content is kept in typed TypeScript files, and the contact form sends messages from the browser through [EmailJS](https://www.emailjs.com/).

## Table of contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Usage guide](#usage-guide)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Editing content](#editing-content)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [License](#license)

## Features

**Page sections**

- Hero with portrait, availability status, résumé download and shortcuts to the work and contact sections
- About, Experience (expandable career timeline), Selected work, Technical range, "Why hire me", Education and Contact
- Project filter: all work, healthcare only, or personal only
- Healthcare case study in a modal dialog, with a workflow mock-up (labelled as fictional data), an architecture diagram and a list of contributions
- Personal project cards with screenshots, live demo and source links

**Navigation**

- Tablet and desktop (768px and up): a floating icon rail that expands into a full sidebar, with tooltips, a foldable Projects menu, navigation search (<kbd>⌘K</kbd> / <kbd>Ctrl K</kbd>) and Messages and Settings panels
- Phones: a bottom bar with a "More" sheet
- A clean URL for each section (`/about`, `/projects`, …) with working back, forward and reload
- Active-section highlighting while scrolling
- Old `#section` links are redirected to the matching path
- A custom "Page not found" page

**Contact**

- Form with client-side validation, inline errors and a hidden honeypot field against simple bots
- Protection against double submission, a 20-second delivery timeout and separate "failed" and "unconfirmed" states
- "Open in email app" fallback that carries over the typed subject and message
- Copy-email button, plus email, phone and LinkedIn links

**Theming and accessibility**

- Follows the operating system theme until the visitor chooses one, and remembers that choice
- Theme cross-fade in browsers that support the View Transitions API
- Skip-to-content link, labelled landmarks, live status announcements and reduced-motion handling
- Responsive layouts, checked for horizontal overflow from 320px to 2560px

## Tech stack

| Area | Technology |
| --- | --- |
| UI | [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/) |
| Build | [Vite 6](https://vite.dev/) with the SWC React plugin |
| Routing | [React Router 7](https://reactrouter.com/) |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/), PostCSS, Autoprefixer, CSS custom properties |
| Components | [Astryx](https://www.npmjs.com/package/@astryxdesign/core) core and neutral theme (buttons, text fields, theming), with StyleX as its peer dependency |
| Animation and graphics | [Framer Motion](https://motion.dev/), [Hairline](https://www.npmjs.com/package/@lucasmarkes/hairline) line figures, inline SVG |
| Icons | [Lucide](https://lucide.dev/) |
| Class utilities | `clsx`, `tailwind-merge` |
| Email | `emailjs-com` |
| Testing | [Vitest](https://vitest.dev/), Testing Library, jsdom, [Playwright](https://playwright.dev/) |
| Linting | ESLint 9, typescript-eslint, React and React Hooks plugins |
| Fonts | Instrument Sans and Instrument Serif (Google Fonts) |
| Hosting configuration | `vercel.json` for [Vercel](https://vercel.com/) |

## Getting started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.19 or later in the 20.x line, 22.13 or later in the 22.x line, or 24 and above
- npm (included with Node.js)
- Git

### Installation

1. Clone the repository:

   ```sh
   git clone https://github.com/Manukaushikk/Portfolio-2.0.git
   cd Portfolio-2.0
   ```

2. Install the exact dependency versions from `package-lock.json`:

   ```sh
   npm ci
   ```

3. Create a local environment file, then fill it in as described in [Environment variables](#environment-variables):

   ```sh
   cp .env.example .env.local
   ```

4. Start the development server:

   ```sh
   npm run dev
   ```

5. Open <http://localhost:8080>.

The site runs without step 3. Only message delivery from the contact form needs it.

## Environment variables

| Variable | Required for | Description | Example |
| --- | --- | --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | Contact form | ID of the EmailJS email service | `service_abc123` |
| `VITE_EMAILJS_TEMPLATE_ID` | Contact form | ID of the EmailJS email template | `template_abc123` |
| `VITE_EMAILJS_PUBLIC_KEY` | Contact form | EmailJS account public key | `your_public_key` |

```sh
# .env.local
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_abc123
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

`.env` and `.env.*` files are ignored by Git, except `.env.example`.

> [!IMPORTANT]
> Vite copies every `VITE_` variable into the browser bundle, so these values are visible to visitors. Use only the EmailJS **public** key, never a private key.

### Setting up EmailJS

1. Create an EmailJS account and connect an email service.
2. Create a template that delivers to the inbox where you want to receive messages. The app sends these template variables:

   | Variable | Contents |
   | --- | --- |
   | `name`, `from_name` | Sender's name |
   | `email`, `reply_to` | Sender's email address |
   | `subject` | Message subject |
   | `message` | Message body |

3. Copy the service ID, template ID and public key into `.env.local`, then restart the development server.
4. Restrict the service to your domain and set rate limits in the EmailJS dashboard.
5. Send a real message and confirm that it arrives.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 8080 |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Build in Vite's `development` mode |
| `npm run preview` | Serve the built `dist/` folder locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check the application and the tool configuration files |
| `npm test` | Run unit and integration tests once |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright end-to-end tests |

## Usage guide

### Moving around

Use the sidebar, the mobile bottom bar or the in-page links. Each section has its own address, so `/experience` can be shared or bookmarked directly.

### Searching the navigation

Press <kbd>⌘K</kbd> (macOS) or <kbd>Ctrl K</kbd>, type part of a destination name and press <kbd>Enter</kbd>. Search covers navigation items, not page text. <kbd>Esc</kbd> closes an open panel or collapses the sidebar.

### Changing the theme

Use the **Night mode** switch in the sidebar or in the mobile "More" sheet. To follow the operating system again, open **Settings** and choose **Match system appearance**.

### Viewing work

In **Selected work**, choose **All work**, **Healthcare** or **Personal**. **Read the case study** opens the dialog. Close it with the close button, <kbd>Esc</kbd> or a click on the backdrop.

### Getting in touch

Fill in all four fields of the contact form and select **Send message**.

| Field | Rule |
| --- | --- |
| Full name | Required, up to 80 characters |
| Email | Required, valid address, up to 254 characters |
| Subject | Required, up to 120 characters |
| Message | Required, 10 to 2000 characters |

The **Contact** item in the sidebar opens a short panel of notes first. **Write a message** takes you to the form.

## Project structure

```text
.
├── e2e/
│   └── portfolio.spec.ts       # Playwright end-to-end tests
├── public/
│   ├── pdfs/Manu_CV.pdf        # Downloadable résumé
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── app/                    # App shell, routes and theme provider
│   ├── assets/                 # Portrait and project screenshots
│   ├── components/
│   │   ├── layout/             # Sidebar (all navigation) and footer
│   │   ├── ui/                 # Shared button
│   │   └── *.tsx               # Section wrapper, illustrations, error boundary, etc.
│   ├── config/                 # Profile details, section list, EmailJS settings
│   ├── features/
│   │   ├── about/
│   │   ├── approach/           # "Why hire me"
│   │   ├── contact/            # Form, validation, delivery and their tests
│   │   ├── education/
│   │   ├── experience/
│   │   ├── hero/
│   │   ├── projects/           # Filter, case study and project cards
│   │   └── skills/
│   ├── hooks/                  # Theme and active-section hooks
│   ├── lib/utils.ts            # Class name helper
│   ├── pages/                  # HomePage and NotFoundPage
│   ├── styles/controls.css     # Button and form control states
│   ├── index.css               # Global and section styles
│   └── main.tsx                # Entry point
├── .env.example
├── design.md                   # Design system notes
├── index.html                  # Metadata, fonts and pre-paint theme script
├── tokens.css                  # Color, type, spacing and motion tokens
├── tailwind.config.ts
├── vercel.json
├── vite.config.ts
├── vitest.config.ts
└── playwright.config.ts
```

Files ending in ` 2` or ` 3` (for example `Hero 2.tsx`) are leftover copies. The application does not import them, and ESLint and TypeScript skip them. Edit the file without the number.

## Architecture

### Application flow

```mermaid
flowchart TD
    A[main.tsx] --> B[ErrorBoundary]
    B --> C[ThemePreferenceProvider]
    C --> D[Astryx Theme and BrowserRouter]
    D --> E[HomePage]
    D --> F[NotFoundPage]
    E --> G[Sidebar]
    E --> H[Feature sections]
    E --> I[SiteFooter]
    H --> J[Contact form]
    J --> K[EmailJS API]
```

### Routing

`/` and each section path (`/about`, `/experience`, `/projects`, `/skills`, `/approach`, `/education`, `/contact`) render the same `HomePage`. The section list in `src/config/navigation.ts` generates these routes. The `useActiveSection` hook:

- scrolls to the section that matches the current path
- intercepts clicks on internal section links and routes them on the client
- tracks the section in view so the navigation can highlight it

Any other path renders `NotFoundPage`, which is loaded lazily.

### Components

Each folder in `src/features/` owns one page section, along with its data and logic. Shared pieces live in `src/components/`. The `Section` component gives sections a consistent numbered heading, and `components/ui/button.tsx` wraps the Astryx button. The `@/` import alias points to `src/`.

### State management

The app uses React's built-in state, with no external state library.

| State | Location |
| --- | --- |
| Theme | `ThemePreferenceContext`, saved in `localStorage` under `theme` |
| Contact form | `useContactForm` hook |
| Sidebar, panels and search | Local state in `Sidebar` |
| Project filter | Local state in `Projects` |

An inline script in `index.html` applies the theme before the first paint, which avoids a flash of the wrong colors.

### API integration

The only external API is EmailJS. `sendContactMessage.ts` loads `emailjs-com` on the first send, strips line breaks and tabs from the name and subject, and stops waiting after 20 seconds. A timeout is reported as "unconfirmed" because the message may still arrive.

Client-side validation and the honeypot can be bypassed, so rely on EmailJS settings for abuse protection.

### Authentication

The portfolio has no authentication, accounts or protected routes. AWS Cognito and role-based access are mentioned in the content as part of the professional work it describes.

### Styling

Design tokens are defined in `tokens.css` and `src/app/portfolioTheme.ts`. Cascade layers declared in `index.html` keep Tailwind's reset below the Astryx component styles. See [design.md](design.md) for the design rules.

### Build output

`vite.config.ts` splits React, Astryx and StyleX into separate vendor chunks.

## Editing content

| To change | Edit |
| --- | --- |
| Name, email, phone, links, location, résumé path | `src/config/profile.ts` |
| Roles | `src/features/experience/data.ts` |
| Projects | `src/features/projects/data.ts` |
| Case study text | `src/features/projects/HealthcareCaseStudy.tsx` |
| Skills | `src/features/skills/data.ts` |
| Degree and certifications | `src/features/education/data.ts` |
| Hero, About and "Why hire me" text | The component in the matching feature folder |
| Sidebar items, messages and handle | Top of `src/components/layout/Sidebar.tsx` |
| Page title and social metadata | `index.html` |
| Résumé file | `public/pdfs/Manu_CV.pdf` |

For example, a personal project is one entry in the `personalProjects` array:

```ts
{
  name: "Project name",
  summary: "One or two sentences about the project.",
  technologies: ["React", "TypeScript"],
  image: screenshot, // imported from "@/assets/..."
  imageAlt: "Description of the screenshot",
  liveUrl: "https://example.com/",
  codeUrl: "https://github.com/user/repository",
}
```

Some tests check for specific text, links and counts, so update them when the content changes.

## Testing

### Unit and integration tests

```sh
npm test
```

Vitest runs in a jsdom environment. The tests in `src/features/contact/` cover validation rules and the form's invalid, success, repeat-submit and failure paths.

### End-to-end tests

Install the browser once, then run the suite:

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts its own development server on port 4173 with placeholder EmailJS values, and intercepts the delivery request, so no email is sent. The tests run in Chromium and cover navigation, responsive layouts, the project filter and case study, themes, the 404 page, the résumé download, clipboard copy and the contact form.

### Before opening a pull request

```sh
npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e
```

## Deployment

`npm run build` produces a static site in `dist/`.

### Vercel

1. Import the GitHub repository into Vercel.
2. Use the **Vite** preset (build command `npm run build`, output directory `dist`).
3. Add the three [environment variables](#environment-variables) in the project settings.
4. Deploy. Redeploy after changing a variable, because values are embedded at build time.

`vercel.json` rewrites all paths to `index.html`, so section URLs work when opened or reloaded directly:

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Other static hosts

Upload `dist/` and configure the host to serve `index.html` for unknown paths. The build expects to be served from the domain root.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| The form always says the message could not be sent | All three variables are set, and the server was restarted or the site rebuilt afterwards |
| EmailJS returns `Gmail_API: Invalid grant` | Reconnect the Gmail account in the EmailJS dashboard |
| A section URL returns 404 after deployment | The host must fall back to `index.html` |
| Playwright reports a missing browser | Run `npx playwright install chromium` |
| Port 8080 is in use | Run `npm run dev -- --port 3000` |

The repository also contains an older `bun.lockb`. Use npm, since `package-lock.json` is the lockfile that these instructions rely on.

## Contributing

1. Create a branch from `main`.
2. Make your change, and add or update tests where behaviour changes.
3. Run the [checks above](#before-opening-a-pull-request).
4. Open a pull request that describes the change.

## License

This repository does not include a license file. The code, résumé, photograph and written content remain the property of their owner. Ask before reusing them.
