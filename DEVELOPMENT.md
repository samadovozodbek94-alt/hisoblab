# Development and verification

[Uzbek setup and administration](README.uz.md) · [Security](SECURITY.md) · [Licensing scope](RIGHTS.md)

## Local development

Use Node.js 24. Run `npm ci` in a clean checkout. Use `npm run check` before opening a pull request. Rebuild after editing source. Open `HisobLab.html` from disk to exercise offline mode. An ordinary static web server does not supply the online API.

| Command | Result |
| --- | --- |
| `npm run workbooks` | Recreates Excel/ and Darslar_auditi.csv from the course data. |
| `npm run build:offline` | Writes the standalone HTML. |
| `npm run build:server` | Builds dist/server/index.js and copies migrations and the manifest. |
| `npm run build` | Builds both targets. |
| `npm test` | After building, runs the checks below. |
| `node test-kit.mjs` | Runs only the standalone translation and classroom tests, without npm dependencies. |

The hosted course and GitHub releases are published separately. A commit does not update the hosted course.

## Tests and boundaries

- test-kit.mjs covers translation pairs, decimal separators, escaped text, diagnostics and invalid or duplicate reports.
- test.cjs, regression.cjs, audit.cjs and audit23.cjs cover variants, render states, workbook answers, versioned exams, backups and the 80% cutoff.
- servertest.mjs uses temporary SQLite data and the built Worker. scripts/validate-artifact.mjs checks the exported fetch handler, migrations and page title.
- Smoke test the browser at 320, 390 and 1440 px. Switch translator directions, enter an unmatched bracket, switch to Russian for a journal entry, then export and import a fictional classroom task and report in English. Verify a summary download and lesson navigation.
- Recheck desktop Excel, OAuth, QR verification and a staging database separately before making deployment claims. A passing formula test is not proof of parity with every spreadsheet engine.

## Translator API

`translate(expression, source)` returns a string. Use `en` (default, decimal point) or `ru` (decimal comma). The input must start with = and be at most 2,048 characters. `pairs` exposes frozen [Russian, English] tuples. A SyntaxError carries a code such as `quote`, `bracket`, `function` or `separator`. The translator preserves quoted text and sheet names. It does not validate the full Excel grammar. Do not pass formula input to eval.

## Hosted build

The portable manifest expects a D1 binding named DB. Apply the SQL files under drizzle in order to a new database. Never rerun a migration blindly on an existing deployment. Keep credentials and ADMIN_DIGEST in the hosting provider’s secrets. A Sites deployment also needs its assigned project ID through SITES_PROJECT_ID. Run `npm run build:server` then `npm run validate -- --publish` to check the supplied identifier. This command does not publish anything.

## Release checklist

1. Update the version, HTML title, artifact assertion and changelog together.
2. Run the clean install and checks. Review the exact diff, license scope and notices.
3. Test the offline build with fictional data and check the ZIP has 180 XLSX files inside Excel/.
4. Tag the tested revision and attach the offline ZIP and its checksum. Describe remaining limits and confirm that no local user profiles or credentials are present.
