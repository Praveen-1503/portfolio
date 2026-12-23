# Praveen V — Portfolio

Minimal, dark-themed responsive portfolio featuring the **Privacy Browser Vision Agent** case study, selected ML/systems projects, experience, and an interactive A4 resume viewer with clean PDF printing.

## Run locally

```bash
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

## Updating links or attaching your original PDF

All personal data, project case studies, experience, and social URLs live in [`src/data/profile.ts`](src/data/profile.ts).

1. Fill in `PROFILE.socials` (`linkedin`, `github`, `leetcode`, `privacyAgentRepo`) — links render automatically once populated.
2. *(Optional)* Place your original PDF in `public/Praveen_V_Resume.pdf` and set `PROFILE.resumePdfUrl = '/Praveen_V_Resume.pdf'` to switch the resume toolbar button from **Print / Save PDF** to a direct file download.

## Deploying

The app builds to a static `dist/` directory (`npm run build`) with `vercel.json` included for SPA routing:

- **Vercel:** Import the repo (or run `npx vercel`) — preset auto-detected as Vite.
- **Netlify:** Build command `npm run build`, publish directory `dist`.
- **Cloudflare Pages:** Build command `npm run build`, output directory `dist`.
