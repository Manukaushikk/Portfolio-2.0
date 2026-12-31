# Manu Kaushik — Portfolio

[![Live demo](https://img.shields.io/badge/Live_demo-visit_site-9A3412?logo=vercel&logoColor=white)](https://portfolio-phi-azure-yk0noupqbd.vercel.app/)
[![Production deployment](https://img.shields.io/github/deployments/Manukaushikk/Portfolio-2.0/Production?label=vercel&logo=vercel)](https://github.com/Manukaushikk/Portfolio-2.0/commits/main)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)

The personal portfolio of Manu Kaushik, a frontend developer with a focus on healthcare applications. It is a single-page React application that presents work experience, a healthcare case study, personal projects, skills, education and a contact form, in light and dark themes.

Content is kept in typed TypeScript files. The only server code is one Vercel serverless function, which emails contact form messages through [Resend](https://resend.com/).

## Live demo

**[portfolio-phi-azure-yk0noupqbd.vercel.app](https://portfolio-phi-azure-yk0noupqbd.vercel.app/)**

Message delivery from the live contact form requires `RESEND_API_KEY` to be set in the Vercel project. See [Contact form and email delivery](#contact-form-and-email-delivery).

## Table of contents

- [Live demo](#live-demo)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Scripts](#scripts)
- [Usage guide](#usage-guide)
- [Project structure](#project-structure)
- [Architecture](#architecture)
- [Contact form and email delivery](#contact-form-and-email-delivery)
- [Editing content](#editing-content)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [References](#references)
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

- Form that emails `manurwr15@gmail.com` through a server-side function, so no API key reaches the browser
- Validation in the browser and again on the server, inline errors and a hidden honeypot field against simple bots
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
| Server | Vercel serverless function (`api/contact.ts`) |
| Email | [Resend](https://resend.com/) REST API, called with `fetch` |
| Testing | [Vitest](https://vitest.dev/), Testing Library, jsdom, [Playwright](https://playwright.dev/) |
| Linting | ESLint 9, typescript-eslint, React and React Hooks plugins |
| Fonts | Instrument Sans and Instrument Serif (Google Fonts) |
| Hosting | [Vercel](https://vercel.com/), configured with `vercel.json` |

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

The site runs without step 3. Only message delivery from the contact form needs it. `npm run dev` also serves `/api/contact`, so the whole form flow works locally.

## Environment variables

| Variable | Required | Description | Example |
| --- | --- | --- | --- |
| `RESEND_API_KEY` | For email delivery | Secret Resend API key, read only by the server function | `re_your_api_key` |
| `CONTACT_FROM` | No | Sender address on a domain verified in Resend | `Portfolio <contact@your-domain.com>` |

```sh
# .env.local
RESEND_API_KEY=re_your_api_key
```

`.env` and `.env.*` files are ignored by Git, except `.env.example`.

> [!IMPORTANT]
> Never rename `RESEND_API_KEY` with a `VITE_` prefix. Vite copies every `VITE_` variable into the browser bundle.

The recipient address is not an environment variable. It is fixed in `api/contact.ts`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server on port 8080 |
| `npm run build` | Create a production build in `dist/` |
| `npm run build:dev` | Build in Vite's `development` mode |
| `npm run preview` | Serve the built `dist/` folder locally (without `/api/contact`) |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Type-check the application, server function, server tests and tool configuration |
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
├── api/
│   └── contact.ts              # Serverless function that sends contact email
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
│   ├── config/                 # Profile details and section list
│   ├── features/
│   │   ├── about/
│   │   ├── approach/           # "Why hire me"
│   │   ├── contact/            # Form, validation, API request and their tests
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
├── tests/
│   ├── contactApi.test.ts      # Server function tests
│   └── contactApiDevServer.test.ts  # Local env loading test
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
    J -->|POST /api/contact| K[Serverless function]
    K --> L[Resend API]
    L --> M[manurwr15@gmail.com]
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

### API

The application has one endpoint of its own, `POST /api/contact`, described in [Contact form and email delivery](#contact-form-and-email-delivery). In development, a small plugin in `vite.config.ts` serves the same function.

### Authentication

The portfolio has no user authentication, accounts or protected routes. The server authenticates to Resend with the API key. AWS Cognito and role-based access are mentioned in the content as part of the professional work it describes.

### Styling

Design tokens are defined in `tokens.css` and `src/app/portfolioTheme.ts`. Cascade layers declared in `index.html` keep Tailwind's reset below the Astryx component styles. See [design.md](design.md) for the design rules.

### Build output

`vite.config.ts` splits React, Astryx and StyleX into separate vendor chunks.

## Contact form and email delivery

Every message sent from the form is emailed to **`manurwr15@gmail.com`**.

1. The form validates the four fields in the browser.
2. `sendContactMessage.ts` posts them as JSON to `/api/contact`.
3. `api/contact.ts` checks the request, validates the fields again with the same rules and calls Resend.
4. The email has the subject `Portfolio: <subject>`, lists the sender's name, email, subject and message, and sets **Reply-To** to the sender, so you can reply directly.

The form shows a loading state while sending, and a success message only after Resend accepts the email. Acceptance does not guarantee arrival in the inbox.

### Set up delivery

1. Create a [Resend](https://resend.com/) account **using `manurwr15@gmail.com`**. Without a verified domain, Resend's test sender delivers only to the account owner's address.
2. Create an API key.
3. Set `RESEND_API_KEY` in `.env.local` for development and in the Vercel project for production.
4. Redeploy for production. The development server reloads `.env.local` on its own when a key is first added; restart it after changing an existing key.
5. Send a test message and check the inbox and spam folder.

### Check whether delivery is configured

This sends a real email if everything is set up:

```sh
curl -X POST https://portfolio-phi-azure-yk0noupqbd.vercel.app/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"test@example.com","subject":"Delivery test","message":"Checking contact form delivery."}'
```

`{"ok":true}` means Resend accepted the email. `{"error":"Email delivery is not configured"}` means the deployment has no `RESEND_API_KEY`: add it in Vercel and redeploy.

To send from your own address, verify a domain in Resend and set `CONTACT_FROM`.

### API reference

Request:

```sh
curl -X POST http://localhost:8080/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"Jane Doe","email":"jane@example.com","subject":"Frontend role","message":"I would like to connect."}'
```

A successful request returns `{"ok":true}`. Errors return `{"error":"..."}`.

| Status | Meaning |
| --- | --- |
| 200 | Resend accepted the email |
| 400 | Missing or invalid fields, malformed JSON, or a body over 10,000 characters |
| 403 | The request came from another website's origin |
| 415 | The content type is not `application/json` |
| 502 | Resend rejected the request or could not be reached |
| 503 | `RESEND_API_KEY` is not set |
| 504 | Resend did not answer within 10 seconds (the form reports delivery as unconfirmed) |

### Abuse protection

The recipient is fixed, header fields are reduced to a single line and the origin of browser requests is checked. Scripts can still call the endpoint directly, and the function does no rate limiting. If spam becomes a problem, add a rate limit rule for `/api/contact` in the [Vercel Firewall](https://vercel.com/docs/vercel-firewall).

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

Vitest covers two areas. The tests in `src/features/contact/` run in jsdom and check the validation rules, the API request (success, error statuses, network failure and timeouts) and the form (empty and invalid input, loading, success, failure, unconfirmed delivery, repeat submits and the honeypot). The tests in `tests/` run in Node: they check the server function's recipient, input validation and provider errors with Resend mocked, and that the development server picks up a newly added key.

### End-to-end tests

Install the browser once, then run the suite:

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts its own development server on port 4173 and intercepts the delivery request in the browser, so no email is sent. The tests run in Chromium and cover navigation, responsive layouts, the project filter and case study, themes, the 404 page, the résumé download, clipboard copy and the contact form, including its error state.

### Before opening a pull request

```sh
npm run lint && npm run typecheck && npm test && npm run build && npm run test:e2e
```

## Deployment

The production site is at <https://portfolio-phi-azure-yk0noupqbd.vercel.app/>. The GitHub repository is connected to Vercel, which deploys each push to `main` to production. Each commit on [`main`](https://github.com/Manukaushikk/Portfolio-2.0/commits/main) shows the result of its deployment.

`npm run build` produces the static site in `dist/`. Vercel also builds `api/contact.ts` as a serverless function.

### Deploy your own copy

1. Import the repository into Vercel.
2. Use the **Vite** preset (build command `npm run build`, output directory `dist`).
3. Add the [environment variables](#environment-variables).
4. Change the recipient in `api/contact.ts` to your own address.
5. Deploy.

### Production environment variables

In the Vercel dashboard, open the project, go to **Settings → Environment Variables**, add `RESEND_API_KEY` for the **Production** environment and redeploy. A new value applies only to deployments made after it is saved.

### Routing on Vercel

`vercel.json` rewrites page paths to `index.html`, so section URLs work when opened or reloaded directly. Vercel serves files and functions before applying the rewrite, so `/api/contact` still reaches the function.

```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Other hosts

The static site works on any host that serves `index.html` for unknown paths from the domain root. The contact form also needs `api/contact.ts` to run at `/api/contact`, which may require adapting it to that host.

## Troubleshooting

| Problem | What to check |
| --- | --- |
| The form says the message could not be sent | [Check whether delivery is configured](#check-whether-delivery-is-configured), then read the server log or Vercel function log |
| Log shows `RESEND_API_KEY is not set` | Add the variable, then restart or redeploy |
| Log shows status `401` | The API key is wrong or revoked |
| Log shows status `403` | Without a verified domain, the recipient must be the Resend account owner's address |
| No email after a success message | Check the spam folder and the email log in the Resend dashboard |
| The form fails under `npm run preview` | Preview serves static files only. Use `npm run dev` |
| A section URL returns 404 after deployment | The host must fall back to `index.html` |
| Playwright reports a missing browser | Run `npx playwright install chromium` |
| Port 8080 is in use | Run `npm run dev -- --port 3000` |

The repository also contains an older `bun.lockb`. Use npm, since `package-lock.json` is the lockfile that these instructions rely on.

## References

- [Vite documentation](https://vite.dev/guide/)
- [React documentation](https://react.dev/)
- [React Router documentation](https://reactrouter.com/)
- [Tailwind CSS v3 documentation](https://v3.tailwindcss.com/docs)
- [Vercel Functions](https://vercel.com/docs/functions)
- [Vercel environment variables](https://vercel.com/docs/environment-variables)
- [Resend: send email API](https://resend.com/docs/api-reference/emails/send-email)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [Vitest documentation](https://vitest.dev/guide/)

## Contributing

1. Create a branch from `main`.
2. Make your change, and add or update tests where behaviour changes.
3. Run the [checks above](#before-opening-a-pull-request).
4. Open a pull request that describes the change.

## License

This repository does not include a license file. The code, résumé, photograph and written content remain the property of their owner. Ask before reusing them.
