# Contributing to HisobLab

We welcome reports in Uzbek, English and Russian. **Savol va takliflarni o‘zbek tilida yuborishingiz mumkin.** Please be specific and respectful. Do not post private learner records or real company documents.

## Report a problem

[Choose an issue template](https://github.com/samadovozodbek94-alt/hisoblab/issues/new/choose). Include your browser, offline or online mode, lesson number, a minimal fictional example and the result you expected. For translation problems include both Excel locales. Use [private reporting](SECURITY.md) for security concerns.

## Change code

1. Read [RIGHTS.md](RIGHTS.md). Make a fork and a branch with one purpose, such as `fix/quoted-sheet-name`.
2. Use Node.js 24, run `npm ci` and reproduce the issue with a small test. For translator-only work run `node test-kit.mjs`.
3. Edit source files. Keep the UI usable at narrow widths. Preserve offline support and do not add tracking.
4. Run `npm run check`. Avoid committing generated archives, workbook copies or local data. Include only intentional changes.
5. Open a pull request against main. Link the issue, describe the change and list checks you ran. For UI changes attach a screenshot with fictional data.

Submit only code you can share under the MIT terms. Discuss educational content changes before submitting them. Keep third-party attribution intact.

## O‘zbekcha

Xatoni qayta ko‘rish uchun dars raqami, brauzer, formula, kutilgan va amaldagi javobni yozing. Haqiqiy korxona ma’lumotlarini misol sifatida ishlatmang. Kodni alohida tarmoqda o‘zgartiring. `npm run check` natijasini yozib, main tarmog‘iga pull request oching. Xavfsizlik muammosini [yopiq yuboring](SECURITY.md).
