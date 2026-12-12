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
