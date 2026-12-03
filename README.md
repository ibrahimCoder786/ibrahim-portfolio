# Ibrahim Mohammad — Full-Stack Developer Portfolio

Personal engineering portfolio built with **React 19**, **TypeScript**, **Tailwind CSS v4**, **Three.js**, and **Framer Motion**, showcasing production ERP/POS systems, e-commerce platforms, WordPress engineering, experience, and an interactive downloadable CV.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Content & CV Updates

- Edit portfolio entries, projects, experience, and contact metadata in `src/data/portfolio.ts`.
- Replace `public/Ibrahim_Mohammad_CV.pdf` whenever updating the downloadable PDF.
- Project showcase images live in `public/projects/`.

## Deploy to GitHub Pages

A GitHub Actions workflow is already configured at `.github/workflows/deploy.yml` (and `vite.config.ts` uses `base: './'` so it works on both `username.github.io` and `username.github.io/<repo>`):

1. Create a new repository on GitHub (for example `ibrahim-portfolio` or `ibrahimCoder786.github.io`) and add it as `origin`:
   ```bash
   git remote add origin https://github.com/ibrahimCoder786/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, open **Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. Every push to `main` automatically builds and publishes the live site. Alternatively, run `npm run deploy` to publish via `gh-pages`.
