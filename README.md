# Prince Malonzo — Portfolio

A responsive personal portfolio for **Prince Barachiel Malonzo, Full Stack Developer**, built with Next.js App Router, React, TypeScript, Tailwind CSS, selected shadcn/ui components backed by Radix, Motion, and Lucide.

## Local setup

Use Node.js 22.13 or newer (Node 24 recommended; recorded in `.nvmrc`) and npm.

```powershell
npm ci
Copy-Item .env.example .env.local
npm run dev
```

Open the Local URL printed by Next.js, normally `http://localhost:3000`.

```powershell
npm run lint
npm run typecheck
npm test
npm run test:browser
npm run build
npm start
```

The browser suite uses an installed Google Chrome in an isolated test profile. It checks the command palette, the dark default theme, resume content (experience, featured project, skills, education), mobile layouts from 320px to 1440px, theme persistence, GitHub calendar keyboard navigation, resume downloads, metadata, contact errors, and WCAG A/AA rules using axe. The invalid-request check expects EmailJS to be configured; without it the endpoint answers 503. It does not send real emails. Install Chrome if it is missing, or adjust `channel` in `playwright.config.ts` to your installed browser.

## Content and assets

- Edit **`src/content/portfolio.ts`** for profile details, highlights, experience, skills, projects, education, and certifications.
- Professional content matches the resume supplied on December 8, 2026, including **Junior Full Stack Developer, May 2026 – December 2026** at Microgenesis Business Systems.
- The latest resume is served from `public/resume/prince-barachiel-malonzo-resume.pdf`.
- The original 240×240 portrait was extracted from the resume without generating or retouching the person. Replace `public/images/prince-malonzo.png` with a higher-resolution original when available, keeping a square crop.
- **Featured projects:** [ImmaCare](https://immacare.site/) (clinic management, stack supplied by Prince: Next.js, Tailwind CSS, TypeScript, MongoDB, Node.js, Express.js) and [CondoEase](https://www.condoease.site/) (condominium management). Both have mobile apps that are not public; their **Request mobile app** buttons lead to the contact form. CondoEase's stack has not been supplied yet, so its card shows no technology chips until `stack` is filled in. The previews in `public/images/projects/` are screenshots of each public landing page supplied by Prince.
- To add a project, append an entry to `projects` with its screenshot under `public/images/projects/`. Only supplied links (`liveUrl`, `repository`) become buttons.
- Freelance availability is shown in the hero. Edit `profile.availability` to update it.
- The National University shield is served locally from `public/images/national-university-logo.webp`. It is the unmodified 2× logo asset from [the university's official website](https://www.nu.edu.ph/).
- The old `/project-builder` link redirects to the contact section. The project builder, client stories, and sample concept projects were removed in December 2026.

## Command palette

Press **Ctrl K** (or **⌘ K** on Mac), or use the **Quick actions** button in the header or hero, to open a searchable command menu. Visitors can jump to any section, open ImmaCare or CondoEase, request a mobile app, copy the email address, send an email, download the resume, open LinkedIn or GitHub, and switch the theme. Arrow keys, Home, End, Enter, and Escape work as expected; it follows the ARIA combobox and listbox pattern. Commands are defined in `src/components/command-palette.tsx` and are built from `src/content/portfolio.ts`, so new projects appear automatically.

## GitHub contribution calendar

The calendar reads **`malonzo-prince`**'s actual publicly visible GitHub contribution activity. It is fetched on the server and cached for one hour. It is not randomly generated and does not require the visitor to sign in.

By default, the site parses GitHub's public contribution-calendar fragment. It only extracts dates, counts, and intensity levels; upstream HTML is never injected into the page. Because public markup can change, parsing is validated and fails to a link to the real GitHub profile rather than displaying fabricated activity.

For the official GitHub GraphQL API, optionally configure a server-only `GITHUB_TOKEN` with access to the account's public contribution data. Only the contributions query is sent. The token is never included in browser code or logs. If it fails, the site falls back to the public fragment. The site does not change repositories or GitHub settings. Private activity only appears to the extent that GitHub makes it visible on the public profile.

The calendar scrolls within its own region on small screens. A single day participates in the tab order; arrow keys, Home, and End navigate the dates. Hover, focus, or tap a square to see its actual count.

## Contact delivery

**Recipient:** `malonzo.princebarachiel31@gmail.com`.

The contact form sends through **EmailJS** using the server-side `POST /api/contact` endpoint. Visitors stay on the portfolio, and a separate Gmail compose link is available as a fallback. EmailJS credentials never enter the browser bundle.

Use the [EmailJS contact template and setup guide](email-templates/README.md) to configure the recipient, subject, and Reply-To address. The template receives only `name`, `email`, and `message`.

To activate delivery:

1. Connect an email service in EmailJS and save the supplied HTML as an email template. Keep **To Email** fixed at `malonzo.princebarachiel31@gmail.com` and **Reply-To** set to `{{email}}` in the dashboard.
2. In **EmailJS Account > Security**, enable API requests from non-browser applications. The portfolio sends from a Next.js server function. See the [official Node.js setup](https://github.com/emailjs-com/emailjs-nodejs).
3. Set `EMAILJS_SERVICE_ID`, `EMAILJS_TEMPLATE_ID`, and `EMAILJS_PUBLIC_KEY` in the root `.env` or `.env.local`. Set `EMAILJS_PRIVATE_KEY` when private-key authorization is enabled. Keep these server-only names without a `NEXT_PUBLIC_` prefix.
4. Set `NEXT_PUBLIC_SITE_URL` to the production URL and leave `CONTACT_FORM_ENABLED=true`, or omit the flag. Missing required EmailJS configuration disables delivery with an honest unavailable response.
5. In **Vercel > Project Settings > Environment Variables**, configure the same EmailJS values for Production and any Preview deployments that should send email. Local `.env` changes are not uploaded through Git. Redeploy after changing Vercel environment variables; existing deployments keep their previous configuration. See [Vercel's environment-variable guide](https://vercel.com/docs/environment-variables).
6. Test a submission on the deployed hostname, check the recipient inbox and spam folder, and verify that Reply addresses the visitor. Never commit `.env` files or private keys.

`POST /api/contact` enforces same-origin submissions, bounded JSON bodies, Zod validation, a honeypot, and a best-effort per-instance limit of five valid attempts per client per ten minutes. This in-memory limit is not a distributed quota. The server selects the EmailJS service and template; visitors cannot set the recipient or inject template configuration. The provider request has a 12-second timeout. Network errors and rejected submissions are reported without exposing credentials, preserving the visitor's message on failure.

The portfolio does not store messages in a database. EmailJS and the connected email service process the submission. The form links to EmailJS. See the [EmailJS send API](https://www.emailjs.com/docs/rest-api/send/). Set `CONTACT_FORM_ENABLED=false` to pause the endpoint.

## Vercel deployment

1. Push this project to a repository you own.
2. Import the repository into Vercel and select the **Next.js** framework preset.
3. Use `npm run build`; keep the output-directory setting at its framework default. Use a supported Node version that meets the package's engine requirement.
4. Add the environment variables above. The existing URL in `.env.example` comes from the CV; update it if deploying to a different URL.
5. Deploy, then check theme switching, resume download, GitHub activity, the project link, contact delivery, and social previews on the production hostname.

No paid plan or domain purchase is performed by the source code. A custom domain is optional. EmailJS account credentials are required for contact delivery.

## Structure

```text
src/app/                 Page, metadata, styles, and contact endpoint
src/components/          Portfolio sections and interactive features
src/components/ui/       Small shadcn-style Radix primitives
src/content/portfolio.ts Typed, editable portfolio content
src/lib/                 Contact validation, GitHub data, and configuration
public/                  Original CV and portrait
tests/                   Contact and calendar unit tests
tests/browser/           Responsive and accessibility browser checks
```

Fonts are served from the site through `next/font`; visitors do not make requests to Google Fonts. Initial builds need access to Google Fonts to fetch the font files. The GitHub section has its own unavailable state, so an upstream failure does not block the rest of the portfolio.
