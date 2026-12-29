# NOVIX

Bilingual studio website for **NOVIX**. The site is a single page in Persian (default, right-to-left) and English (left-to-right), with smooth-scroll navigation across the same twelve sections.

This repository is prepared for static hosting on **GitHub Pages**.

## Live site

After GitHub Pages is enabled, the published site is available at:

- Site root: [https://elaheml.github.io/Novix/](https://elaheml.github.io/Novix/)
- Persian: [https://elaheml.github.io/Novix/fa/](https://elaheml.github.io/Novix/fa/)
- English: [https://elaheml.github.io/Novix/en/](https://elaheml.github.io/Novix/en/)

The repository remote is [https://github.com/ElaheMl/Novix](https://github.com/ElaheMl/Novix).

## Stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19
- TypeScript
- Self-hosted variable fonts: Vazirmatn, Manrope, and Michroma

## Requirements

- Node.js 20 or later
- npm 10 or later

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root URL redirects to `/fa` or `/en`.

During local development, the contact form posts to `/api/contact`. Configure SMTP values from `.env.example` if you want the form to send email on a Node server.

## Production build

GitHub Pages serves static files only. A production build therefore:

- exports HTML, CSS, JavaScript, images, and fonts to `out/`
- applies the GitHub Pages base path (`/Novix` for this repository)
- writes trailing-slash routes such as `/fa/` and `/en/`
- serves images without the Next.js image optimization server

```bash
npm run build
npm run preview
```

To reproduce the GitHub Pages path locally:

```bash
# PowerShell
$env:PAGES_BASE_PATH="/Novix"
$env:NEXT_PUBLIC_BASE_PATH="/Novix"
$env:NEXT_PUBLIC_SITE_URL="https://elaheml.github.io/Novix"
npm run build
```

```bash
# macOS / Linux
PAGES_BASE_PATH=/Novix NEXT_PUBLIC_BASE_PATH=/Novix NEXT_PUBLIC_SITE_URL=https://elaheml.github.io/Novix npm run build
```

## Deploy to GitHub Pages

Pushes to `main` run [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). The workflow:

1. Installs dependencies with `npm ci`
2. Reads the Pages base path from `actions/configure-pages`
3. Builds the static export
4. Uploads `out/` and deploys it to GitHub Pages

### One-time repository setup

1. Push this repository to GitHub, including the workflow file.
2. Open the repository on GitHub.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Keep the default `github-pages` environment, or allow deployments from `main`.
6. Confirm **Settings → Actions → General** allows workflows to run.
7. Push to `main`, or open **Actions** and run **Deploy Next.js site to Pages**.
8. Wait until the workflow finishes, then open [https://elaheml.github.io/Novix/](https://elaheml.github.io/Novix/).

Do not choose **Deploy from a branch** for this project. The site must be built by the GitHub Actions workflow.

## Contact form on GitHub Pages

GitHub Pages cannot run the Node.js contact API or SMTP delivery. On the published site, submitting the form opens the visitor’s email client with the enquiry addressed to `hello@novix.studio`. The form layout and copy stay the same.

## Project structure

```text
app/                 App Router pages, metadata, sitemap, and robots
components/          Header, sections, contact form, and UI helpers
content/             Persian and English copy
lib/                 Shared helpers, including GitHub Pages paths
public/              Brand images, studio photo, and Pages entry files
.github/workflows/   GitHub Pages deployment
```

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create the static export in `out/` |
| `npm run preview` | Serve the static export locally |
| `npm run typecheck` | Run the TypeScript checker |

## License

Private project for NOVIX. All rights reserved.
