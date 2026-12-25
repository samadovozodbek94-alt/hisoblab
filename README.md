![HisobLab — Excel in Uzbek](hisoblab-banner.png)

[**O‘zbekcha qo‘llanma**](README.uz.md) · [Open the hosted course](https://hisoblab.ozod-samadov-3154.chatgpt.site) · [Download offline](https://github.com/samadovozodbek94-alt/hisoblab/releases/latest) · [Contribute](CONTRIBUTING.md)

[![Build and test](https://github.com/samadovozodbek94-alt/hisoblab/actions/workflows/ci.yml/badge.svg)](https://github.com/samadovozodbek94-alt/hisoblab/actions/workflows/ci.yml) [![Release](https://img.shields.io/github/v/release/samadovozodbek94-alt/hisoblab)](https://github.com/samadovozodbek94-alt/hisoblab/releases) [![Code license](https://img.shields.io/badge/code-MIT-00734b)](RIGHTS.md)

# HisobLab

Learn spreadsheet skills in Uzbek by working through accounting tasks. Find duplicate invoices, reconcile a bank statement or translate a Russian Excel formula into English. The course runs in a browser, including offline.

**15 modules · 180 lessons · 900 workbook exercises · 360 final exam questions**

## Try one lesson

1. Open the [course](https://hisoblab.ozod-samadov-3154.chatgpt.site) or extract the **HisobLab** ZIP attached to a [release](https://github.com/samadovozodbek94-alt/hisoblab/releases). Open `HisobLab.html` in Chrome or Edge.
2. In **Kurslar**, open **Katak havolalari**. Multiply the dollar amount in B5 by the exchange rate in B2 using `=B5*$B$2`.
3. Change the exchange rate and see why the reference to B2 must stay fixed. Complete the practice and the quiz. The simulator lets you experiment without changing your grade.

[![HisobLab dashboard with course progress and study plan](dashboard.png)](dashboard.png)

## Workshop · Ustaxona

The 2.4 download includes a workshop with Uzbek, Russian and English controls. The main course is in Uzbek. Hosted and downloadable versions can differ.

| Tool | What you can do |
| --- | --- |
| Formula translator | Switch between 42 EN/RU function pairs. See hints for separators, quotes and parentheses. |
| Journal entries | Choose debit and credit accounts for three transactions and check the reasoning. |
| Classroom | Assign a range of lessons, share a JSON task and combine voluntary reports locally. [Pilot guide](PILOT.md) |

[![Formula translator showing Russian and English versions of IF and ROUND](workshop.png)](workshop.png)

<details>
<summary>See the practice simulator</summary>

![Practice simulator](simulator.png)

</details>

## Reuse the translator

Copy [formula-kit.mjs](formula-kit.mjs) and the [MIT notice](LICENSE) into your project. This ES module has no dependencies and imports no course data.

```js
import { translate } from './formula-kit.mjs'
translate('=IF(B2>0,ROUND(B2*1.2,2),0)', 'en')
// =ЕСЛИ(B2>0;ОКРУГЛ(B2*1,2;2);0)
translate('=СУММ(A2;B2)', 'ru')
// =SUM(A2,B2)
```

The second argument is the **source** locale. The translator handles the course subset, quoted strings and decimal separators. It does not evaluate expressions or support structured references and array constants. Check the destination spreadsheet’s regional settings. See [developer notes](DEVELOPMENT.md).

## Build and test

Use Node.js 24 with npm. From the repository root run

```sh
npm ci
npm run check
```

This generates the 180 XLSX workbooks, builds offline HTML and a Worker, then tests the formula engine, grading, classroom reports and a temporary SQLite database. Open `HisobLab.html` locally. A personal account, cloud keys and a production database are unnecessary for these tests.

| Area | Entry points |
| --- | --- |
| UI and classroom | [app.jsx](app.jsx), [classroom.jsx](classroom.jsx), [cohort.mjs](cohort.mjs) |
| Formulas and grading | [formula-kit.mjs](formula-kit.mjs), [engine.js](engine.js), [workbook.js](workbook.js) |
| Server and storage | [server.txt](server.txt), [drizzle](drizzle), [build.cjs](build.cjs) |

**Data** · Offline progress lives in your browser. Export a JSON backup from **Sozlamalar** before switching devices. Online sync and certificate verification require a configured server. Never upload a real learner profile to an issue.

## Join the project

[Report a bug or propose an improvement](https://github.com/samadovozodbek94-alt/hisoblab/issues/new/choose) · [Roadmap](ROADMAP.md) · [Changelog](CHANGELOG.md) · [Private security reports](SECURITY.md)

First contribution idea: add a failing example for an EN/RU translation edge case in [test-kit.mjs](test-kit.mjs). Include the input, expected output and spreadsheet locale. Reports in Uzbek, Russian and English are welcome.

## Code and content rights

The original software code is [MIT licensed](LICENSE). **Lessons, assessment content, workbook templates and branding are reserved**, including content embedded in code or bundles. Read the [scope and exclusions](RIGHTS.md) before reusing files. [Third-party notices](THIRD_PARTY_NOTICES.txt) · [Font license](Font-LICENSE).
