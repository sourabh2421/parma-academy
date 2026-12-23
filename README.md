# Parma Academy — School Website

Public website for **Parma Academy**, an ICSE school in Ayodhya — built so parents can find the school on Google, explore academics and admissions, and contact the school easily. Content is managed through a CMS, so school staff can update pages without touching code.

**Live site:** https://parmaacademy.com

## Features

- **CMS-driven content** — pages and images managed in Sanity Studio (`studio-parma-academy/`), no code changes needed for updates
- **SEO-ready** — build-time prerendering and automatic sitemap generation so search engines index every page
- **Admission & employee forms** — EmailJS-powered, with inline success/error status (no `alert()`), an anti-bot honeypot, and an honest email/WhatsApp fallback if EmailJS is not configured
- **Smooth motion** — Framer Motion page transitions and scroll animations
- **Fast on mobile** — Vite build, Tailwind CSS 4, Vercel Speed Insights

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS 4
- **CMS:** Sanity (client + image CDN)
- **Forms:** EmailJS
- **SEO:** react-helmet-async, custom prerender + sitemap scripts

## Repository Structure

The app intentionally lives in a subfolder (the deployment points at it — do not flatten without updating the deploy settings first):

```
parma-academy/            ← repo root (this README)
├── parma-academy/        ← the website app (React + Vite) — run npm commands here
│   ├── src/              ← pages, components, SEO config, Sanity services
│   ├── public/           ← static assets, robots.txt, sitemap
│   ├── scripts/          ← sitemap generation + prerendering (run by `npm run build`)
│   ├── sanity-schema/    ← Sanity schema reference for the frontend
│   ├── .env.example      ← required environment variables (see below)
│   └── vercel.json       ← deployment headers/rewrites
└── studio-parma-academy/ ← Sanity Studio (CMS admin for school staff)
```

## Getting Started

```bash
git clone https://github.com/sourabh2421/parma-academy.git
cd parma-academy/parma-academy
npm install
cp .env.example .env   # then fill in the values (see Environment Variables)
npm run dev
```

Build for production (includes sitemap + prerender):

```bash
npm run build
```

## Environment Variables

Set these in `parma-academy/.env` locally, and in the deployment environment (e.g. Vercel project settings) for the live site. See `parma-academy/.env.example` for the template. Never commit a filled-in `.env`.

| Variable | Required for | Notes |
|---|---|---|
| `VITE_EMAIL_SERVICE_ID` | Admission + employee forms | EmailJS service ID |
| `VITE_ADMISSION_TEMPLATE_ID` | Admission form | EmailJS template ID |
| `VITE_EMPLOYEE_TEMPLATE_ID` | Employee form | EmailJS template ID |
| `VITE_EMAIL_PUBLIC_KEY` | Admission + employee forms | EmailJS public key |
| `VITE_SANITY_PROJECT_ID` | CMS content | Sanity project ID |
| `VITE_SANITY_DATASET` | CMS content | Usually `production` |
| `VITE_SANITY_API_VERSION` | CMS content | Sanity API version date |

If the EmailJS variables are missing or blank, the forms do **not** pretend to submit: they show an "online submission unavailable" message with the school's published email and WhatsApp links instead. After setting them on the live deployment, redeploy and send a real test submission through each form to confirm delivery.

## Author

Built by [Sourabh Singh](https://github.com/sourabh2421) — Full Stack Developer helping local businesses and institutions get found on Google.
