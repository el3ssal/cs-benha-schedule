# Contributing / المساهمة

## Run locally / التشغيل المحلي

```bash
python -m http.server 8000 --directory docs
# open http://127.0.0.1:8000/
```

## Tests / الاختبارات

```bash
pip install --require-hashes -r requirements.lock
python -m pytest -q
ruff check tools tests scripts
python scripts/check_site.py
node --check docs/js/app.js && node --check docs/js/data.js && node --check docs/sw.js
```

- Keep Arabic and English UI/README text together.
- Keep demo data clearly labelled; never present it as official/current.
- Data changes must pass validation and tests and go through a pull request.
- Do not deploy the archived Apps Script endpoint as written.
- Use descriptive commit messages and explain verification in the PR.

- حافظ على النص العربي والإنجليزي معًا في الواجهة وREADME.
- أبقِ وسم البيانات التجريبية واضحًا ولا تقدمها كرسمية أو حالية.
- تغييرات البيانات يجب أن تجتاز التحقق والاختبارات وتمر عبر Pull Request.

## Formatting

JavaScript/CSS are formatted with Prettier, pinned so every machine
produces identical output. The site itself stays dependency-free —
Prettier is a dev-only tool fetched on demand, never shipped:

```bash
npx --yes prettier@3.10.2 --write "**/*.{js,mjs,css}"
npx --yes prettier@3.10.2 --check "**/*.{js,mjs,css}"   # what CI runs
```

Scope is code only: hand-maintained bilingual HTML/Markdown/YAML and
generated/data JSON are excluded via `.prettierignore` (reformatting
them would churn RTL content and data without changing behavior).
Config lives in `.prettierrc.json` and matches `.editorconfig`.

Python is formatted with Ruff (the version pinned in
`requirements.lock`, which CI installs): `ruff format tools tests
scripts`, checked in CI with `ruff format --check tools tests scripts`.

Run the behavioral tests with `node tests-js/app.test.mjs`; CI runs them too.
