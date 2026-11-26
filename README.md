# cristianpale.github.io

Personal portfolio, built with [Astro](https://astro.build) and Tailwind CSS. Italian at `/`, English at `/en/`.

## Develop

```bash
npm install
npm run dev
```

## Edit content

| What | Where |
|---|---|
| Name, email, LinkedIn, CV | `src/data/site.ts` (empty fields are not shown) |
| UI text, bio, skills | `src/i18n/ui.ts` |
| Projects (both languages) | `src/data/projects.ts` |
| Screenshots | `src/assets/projects/<slug>/` |
| CV file | `public/` |

Each project has a `visible` flag. `false` keeps it in the data but removes its card and its case study page from the build.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages (`.github/workflows/deploy.yml`). In the repository settings, set Pages → Source to **GitHub Actions**.
