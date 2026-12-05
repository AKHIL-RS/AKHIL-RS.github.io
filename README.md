# akhil-rs.github.io

Personal portfolio of **Akhil R S**: Technical Lead, AI Agents & Web3 Systems.
Built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Editing content

| What | Where |
|---|---|
| Name, headline, intro, metrics, about, links, "open to work" flag | `src/data/profile.ts` |
| Experience timeline and skills | `src/data/profile.ts` |
| Case studies (one Markdown file each) | `src/content/projects/*.md` |
| Résumé PDF | `public/Akhil-RS-Resume.pdf` |
| Link-preview image | `npm run og` regenerates `public/og.png` from `scripts/og.mjs` |
| Colours, fonts, spacing | `src/styles/global.css` (design tokens at the top) |

To add a case study, copy an existing `.md` file in `src/content/projects/` and change its frontmatter.
`order` sets its position on the homepage. The page is created at `/projects/<file-name>/`.

## Development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

Requires Node 22.23 or newer (Node 24 recommended).

## Deployment

Every push to `main` builds and deploys the site through `.github/workflows/deploy.yml`.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
