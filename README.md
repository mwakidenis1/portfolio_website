# 🚀 Portfolio Website✨😁

✨ Welcome to my responsive portfolio, built with **Vite, React, TypeScript, Tailwind CSS, and shadcn/ui**.

## 🧰 Run Locally

Requires Node.js 18 or later.

```bash
npm install
npm run dev
```

Create a production build with `npm run build`; the output is written to `dist/`.

## ☁️ Deploy to Cloudflare Pages

1. In the [Cloudflare dashboard](https://dash.cloudflare.com/), open **Workers & Pages** and connect this GitHub repository.
2. Select `main` as the production branch.
3. Set the build command to `npm run build` and the output directory to `dist`.
4. Deploy 🚀. New pushes to `main` publish production updates.

Cloudflare Pages serves client-side routes through its single-page application fallback.

### ⚙️ Optional Build Variables

- `VITE_GITHUB_USERNAME` — username for project listings (default: `mwakidenis`).
- `VITE_GITHUB_TOKEN` — optional API token for a higher rate limit. `VITE_` values are public in browser code; never use a privileged secret.

## 🔎 Preview Deployments

Pull requests and non-`main` branches get previews at `*.kivy.pages.dev` ✨. The `main` branch deploys to production 🌐.

---

Made by [mwakidenis](https://github.com/mwakidenis) 💻
