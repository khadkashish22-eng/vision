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
- Confirm the office email, address, map result, and all other organization details with the cooperative.
- The savings account names and Board of Directors roster are published from the cooperative-approved list. Confirm both before future updates.
- Current rates, product terms, eligibility, fees, office hours, governance documents, notices, and official forms are intentionally not asserted here. Publish them only after the cooperative approves the exact content.
- When publishing a notice or document, include its issue date and remove or clearly mark superseded material. Use only approved official documents; do not publish generated sample application forms.
- Calculator inputs are user-adjustable examples, default to 0% interest, and do not include fees or other charges. Results are not offers or guarantees; members should use the cooperative's current written terms.
- The Google Maps link searches the supplied general address; it is not a verified office pin. Confirm the location before publishing precise directions.
