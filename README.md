# Vision SACCOS website

Static, bilingual website for Vision Saving & Credit Co-operative Ltd.

## Build locally

Requires Node.js 20 or later.

```sh
npm ci
npm run build
```

The deployable site is written to `dist/`. Preview it with any static file server, for example:

```sh
python -m http.server 8000 --directory dist
```

## GitHub Pages

The workflow in `.github/workflows/pages.yml` builds and deploys `dist/` on pushes to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Before launch

- The contact and KYM panels are intentionally informational only. They do not submit or store data. Do not collect identity or financial details until an approved, secure form service and privacy notice are configured.
- Confirm all published rates, service descriptions, committee names, notices, affiliations, and regulatory claims with the cooperative.
- The displayed rates and calculator results are illustrative, not offers or guarantees.
