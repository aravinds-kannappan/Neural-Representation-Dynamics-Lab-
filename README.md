# Neural Representation Dynamics Lab

Website for the Neural Representation Dynamics Lab (NRDL). A small research group focused on how neural networks represent, transform, and use structured information internally, with a current focus on positional representations in Vision Transformers.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Markdown blog via `gray-matter` + `remark`
- Deploy to Vercel from GitHub `main`

## Develop

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Content

- `app/page.tsx` — home / lab intro
- `app/research/page.tsx` — research directions
- `app/people/page.tsx` — current researchers
- `app/updates/` — blog index and post pages
- `content/blog/*.md` — blog posts (front matter: `title`, `date`, `author`, `summary`, `tags`)

## Deploy

Push to `main`. Vercel builds and deploys automatically once the repo is connected.
