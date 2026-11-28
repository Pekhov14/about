# Anthony Pekhov

Personal websitefor **Anthony Pekhov**, a backend developer focused on PHP, Symfony and OpenCart, with some frontend work in React/TypeScript.

Live: [anton-pekhov.vercel.app](https://anton-pekhov.vercel.app/)

## About this project

This is the source of my personal site. It collects my experience, CV, toolbox, FAQ and open-source projects in one place. The site is multilingual (EN / RU / UK), has light and dark themes, and is optimized for search engines and social previews.

### What is inside

| Route          | Content                                                   |
|----------------|-----------------------------------------------------------|
| `/`            | Hero, short intro, tools and contacts                     |
| `/work`        | Work experience and project highlights                    |
| `/cv`          | Printable CV page + downloadable PDF                      |
| `/faq`         | Interview / collaboration FAQ with `FAQPage` JSON-LD      |
| `/open-source` | PHP libraries and GitHub contributions                    |
| `/posts`       | Draft posts page, intentionally not listed in the sitemap |

## Stack

- **Next.js 15** (App Router), React 18, TypeScript
- **Tailwind CSS** with custom theme tokens
- **Framer Motion** with `LazyMotion` for animations
- **next/font** with Almarai, no external font requests
- **lucide-react**, **react-icons** and **devicon** for icons
- **Next.js Metadata API**: canonical URLs, Open Graph, Twitter cards, `robots.ts`, `sitemap.ts`
- **Vercel Analytics** in production only
- ESLint 9 flat config and strict TypeScript checks

## Local development

Requires Node.js 26.x (see `engines` in `package.json`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm run dev` and `npm run build` run `build.sh` first. It writes `public/last-updated.json` from the latest git commit date; that file is generated and ignored by git, so do not edit it manually.

### Useful commands

```bash
npm run dev       # start the dev server
npm run build     # production build
npm run start     # serve the production build
npm run lint      # eslint
npx tsc --noEmit  # type check
```

If a dev server is already running on port 3000, do not run a regular production build into the same `.next` directory. Use an isolated output directory instead:

```bash
NEXT_DIST_DIR=.next-check npm run build
NEXT_DIST_DIR=.next-check npx next start -p 3100
```

## Configuration

The canonical site URL is resolved in `lib/seo.ts` in this order:

1. `NEXT_PUBLIC_SITE_URL`
2. `VERCEL_URL` on Vercel
3. `https://anton-pekhov.vercel.app` as the fallback

Set `NEXT_PUBLIC_SITE_URL` if you deploy to another domain so metadata, canonical links, sitemap and OG URLs stay correct.

## Content and contacts

- GitHub: [Pekhov14](https://github.com/Pekhov14)
- LinkedIn: [anton-pekhov](https://www.linkedin.com/in/anton-pekhov/)
- Telegram: [@Anthony_1654](https://t.me/anthony_1654)
- Email: [pehovanton21@gmail.com](mailto:pehovanton21@gmail.com)
