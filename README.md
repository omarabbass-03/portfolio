# Portfolio

Personal portfolio of Omar Abbass, built with **React 19**, **TypeScript** and **Vite**.

🔗 **Live:** https://portfolio-kappa-orcin-30.vercel.app

## Getting started

```bash
npm install
npm run dev       # start dev server at http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

## Customizing

All content is in [`src/data/portfolio.ts`](src/data/portfolio.ts): profile, about text, skills, projects,
experience and social links. It is typed by [`src/types.ts`](src/types.ts), so the compiler flags missing fields.

- **Résumé:** put `resume.pdf` in `public/` and set `resumeUrl: '/resume.pdf'`.
- **Colors and fonts:** edit the CSS variables at the top of [`src/index.css`](src/index.css).
- **Sections:** each one is a component in [`src/components/`](src/components/); add or reorder them in `App.tsx`.

## Structure

```
src/
  components/   Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer
  data/         portfolio.ts — your content
  hooks/        useTheme — light/dark mode, saved to localStorage
  types.ts      content types
```

## Deploying

This is a static site: `npm run build` writes it to `dist/`. You can deploy that folder to Vercel, Netlify,
GitHub Pages or any static host.
