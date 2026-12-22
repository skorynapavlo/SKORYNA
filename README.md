# SKORYNA

Personal-brand website: RF shielding for MRI rooms. Ukrainian (`/uk`) and English (`/en`) versions.

## Stack

React + TypeScript + Vite + Tailwind (shadcn/ui), react-router. Fonts (Unbounded, IBM Plex Sans) are self-hosted via Fontsource.

## Run

```sh
npm i
npm run dev      # local dev server
npm test         # smoke tests
npm run build    # build + per-language head tags in dist/uk and dist/en
```

## Where things live

- `src/i18n/translations.ts`: all text, Ukrainian and English side by side
- `src/seo/seo.json`: domain, email, page titles and descriptions, structured data
- `src/config/site.ts`: social links (empty list by default)
- `src/assets/skoryna-logo*.png`: logo (navy and white); `public/`: favicon, OG image, sitemap, robots
- `vercel.json`: single-page-app rewrite

If the domain is not `skoryna.com`, change `siteUrl` in `src/seo/seo.json` and the URLs in `public/sitemap.xml` and `public/robots.txt`.

## Contact form

Sends through formsubmit.co to the email in `src/seo/seo.json`. The first submission triggers an activation email from FormSubmit to that address: confirm it once.
