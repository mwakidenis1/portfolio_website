# Mwaki Denis — Portfolio

A responsive portfolio and blog built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Run locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; the output is written to `dist/`.

## Deploy to Cloudflare Pages

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/), open **Workers & Pages** and create a Pages application connected to this GitHub repository.
2. Select the `main` branch for production deployments.
3. Set the build command to `npm run build` and the build output directory to `dist`.
4. Start the deployment. Cloudflare Pages will build and publish the site; subsequent pushes to `main` trigger deployments.

The site uses client-side routes, which Cloudflare Pages serves through its single-page application fallback.

Optional build environment variables:

- `VITE_GITHUB_USERNAME` — GitHub username used for project listings; defaults to `mwakidenis`.
- `VITE_GITHUB_TOKEN` — optional GitHub API token for a higher API rate limit. Vite embeds `VITE_` variables in browser code, so this value is public; do not use a secret or privileged token.

## 👀 Preview Deployments

Cloudflare Pages builds previews for pull requests and non-`main` branches at `*.kivy.pages.dev` 🚀. The `main` branch deploys to production 🌐.

---

Made by [mwakidenis](https://github.com/mwakidenis) 💻
