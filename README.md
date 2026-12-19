# Parma Academy — School Website

Public website for **Parma Academy**, an ICSE school in Ayodhya — built so parents can find the school on Google, explore academics and admissions, and contact the school easily. Content is managed through a CMS, so school staff can update pages without touching code.

## Features

- **CMS-driven content** — pages and images managed in Sanity Studio (`studio-parma-academy/`), no code changes needed for updates
- **SEO-ready** — build-time prerendering and automatic sitemap generation so search engines index every page
- **Contact enquiries** — EmailJS-powered contact form
- **Smooth motion** — Framer Motion page transitions and scroll animations
- **Fast on mobile** — Vite build, Tailwind CSS 4, Vercel Speed Insights

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS 4
- **CMS:** Sanity (client + image CDN)
- **Forms:** EmailJS
- **SEO:** react-helmet-async, custom prerender + sitemap scripts

## Getting Started

```bash
git clone https://github.com/sourabh2421/parma-academy.git
cd parma-academy/parma-academy
npm install
npm run dev
```

Build for production (includes sitemap + prerender):

```bash
npm run build
```

## Author

Built by [Sourabh Singh](https://github.com/sourabh2421) — Full Stack Developer helping local businesses and institutions get found on Google.
