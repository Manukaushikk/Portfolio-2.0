# Manu Kaushik portfolio

A single-page portfolio built with React, TypeScript, Vite and Tailwind CSS.

## Develop

```sh
npm install
npm run dev        # http://localhost:8080
npm run lint
npm run typecheck
npm test           # unit and form integration tests
npm run test:e2e   # Chromium responsive and navigation checks
npm run build      # output in dist/
```

## Structure

```
src/
  app/          routes and top-level error handling
  pages/        route components
  features/     one folder per page section, with its data and logic
  components/   shared layout and UI building blocks
  config/       profile details, navigation and EmailJS settings
  hooks/        theme and active-section hooks
  assets/       images
public/pdfs/    downloadable CV
```

## Editing content

- Contact details and CV path: `src/config/profile.ts`
- Experience, projects and skills: the `data.ts` file in each feature folder

## Contact form

Messages are sent with EmailJS. Copy `.env.example` to `.env.local` and set the public service ID, template ID, and public key. Configure the EmailJS template to deliver to the inbox you want to receive messages, with `from_name`, `reply_to`, `subject`, and `message` template variables. Supply the same values through the deployment environment; no provider credentials are stored in source control.

EmailJS runs in the browser, so its public key is visible by design. Restrict the service to the portfolio domain in EmailJS and configure provider-side anti-abuse limits. The form includes required-field validation and a honeypot, but a static client cannot provide server-side validation or robust IP rate limiting. Email delivery has not been confirmed until a real message succeeds with the configured EmailJS service and template.

Email delivery has not been verified in this workspace. The previous EmailJS check returned `Gmail_API: Invalid grant`; reconnect the Gmail account used by the EmailJS service and submit a real message to verify delivery.

## Deployment

The app uses client-side routing, so the host must serve `index.html` for unknown paths.
