# Interactive guide website

The text comes from `../Machine-Vision-Technology-Guide.md` and the figures from `../images`. Edit those, not the generated pages: the site is rebuilt from them each time.

| To do this | Run in this folder |
|---|---|
| Install once | `npm install` |
| Preview while editing | `npm run dev` |
| Build and check every link | `npm run build` |
| Test the formulas and the selector (after a build) | `npm test` |

- **Formulas:** `src/tools/calc.js`, tested in `tests/calc.test.mjs`
- **Calculators:** `src/tools/calculators.js`
- **Simulators:** `src/tools/simulators.js`
- **Selector rules:** `src/tools/rules.js`. Ratings are read from the guide's tables.
- **Where tools appear in the guide:** the lists at the top of `scripts/build-content.mjs`

Search works in the built site (`npm run build`, then `npm run preview`), not in `npm run dev`.

## Publishing

`.github/workflows/site.yml` builds, tests and publishes on every push to `main`. Turn it on once in the GitHub repository: **Settings > Pages > Source: GitHub Actions**.

If the deploy job fails with `Failed to create deployment (status: 404)`, a repository administrator should check that GitHub Pages is enabled with that source. Then rerun the failed workflow from the Actions tab, or run the Website workflow on `main` using **Run workflow**.
