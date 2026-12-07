# Ashwin A A. — Personal Portfolio

A production-ready personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Features

- **Single data source (`/data/portfolio.ts`)**: Edit all copy, projects, stack, experience, education, certifications, and optional testimonials without touching components.
- **Dark & Light Themes**: Defaults to the user's system preference (`prefers-color-scheme`) with zero-flash hydration and an interactive toggle.
- **Responsive & Accessible**: Mobile-first layout tested across 375px, 768px, 1280px, and 1536px; semantic landmarks, keyboard-navigable navigation/modal, visible focus outlines, and `prefers-reduced-motion` support.
- **Projects Archive (`/projects`)**: Category filters plus an accessible modal displaying Problem, Approach, Tech Stack, and Links.
- **SEO Ready**: Metadata, Open Graph, Twitter cards, dynamic `sitemap.xml`, `robots.txt`, dynamic favicon (`app/icon.tsx`), and JSON-LD `Person` schema.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production check locally:

```bash
npm run lint
npm run build
npm run start
```

## Editing Content

1. Open `data/portfolio.ts`.
2. Update any text, project links, certifications, or add entries to `testimonials.items` (the Testimonials section stays hidden while `testimonials.items` is empty).
3. Replace placeholder artwork under `public/images/projects/` with real screenshots and update the corresponding `image` paths in `data/portfolio.ts`.
4. Drop your résumé PDF at `public/resume.pdf`.
5. Drop a `1200x630` Open Graph preview image at `public/og-image.png`.
6. Configure your contact form endpoint:
   - **Option A (Formspree)**: Replace `contact.formEndpoint` in `data/portfolio.ts` with your Formspree URL (`https://formspree.io/f/<your-id>`).
   - **Option B (Next.js API route)**: Keep `"/api/contact"` and wire your email provider (e.g., Resend) inside `app/api/contact/route.ts`.

## Deploying on Vercel

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/).
3. Vercel automatically detects Next.js and builds with zero extra configuration.
4. Update `site.url` in `data/portfolio.ts` to match your live domain.
