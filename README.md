# Brandon Aulac Portfolio

A multi-page React portfolio built with Vite and React Router.

## Included pages

- `/` — Home
- `/projects` — Filterable project gallery
- `/projects/ai-procurement` — Procurement case study
- `/projects/sleep-journal` — Sleep Journal case study
- `/projects/f1-analysis` — Formula 1 case study
- `/about` — Personal introduction and education
- `/experience` — Professional history and capabilities
- `/resume` — Résumé PDF preview and download
- `/contact` — Contact links

## Setup

```bash
npm ci
npm run dev
```

## Required personal files

Add these files to `public`:

```text
public/
├── Resume_Brandon_Aulac.pdf
└── images/
    └── headshot.png
```

Existing project images and portrait are local assets. Review their public-use permissions before release.

## GitHub Pages

Because the site uses `BrowserRouter`, direct links such as `/projects/ai-procurement` need a fallback to `index.html`.

The included `404.html` redirects GitHub Pages routes back into the React app. Before deployment, update `vite.config.js` if the repository is hosted under a subpath:

```js
base: "/YOUR-REPOSITORY-NAME/",
```

For a custom domain or a user site such as `username.github.io`, keep:

```js
base: "/",
```

## Content updates

Most text, project information, skills, and links are stored in:

```text
src/data/siteData.js
src/data/profile.js
```

Update that file instead of editing each page separately.

## Verification

```bash
npm run lint
npm run build
```

Development roadmap and release gates: [docs/portfolio/README.md](docs/portfolio/README.md).
