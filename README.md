<p align="center"><img src="docs/icons/favicon.svg" alt="CS Benha Schedule icon" width="96" height="96"></p>

# FCAI Benha Lecture Schedule — جدول محاضرات حاسبات بنها

[![CI](https://github.com/el3ssal/cs-benha-schedule/actions/workflows/ci.yml/badge.svg)](https://github.com/el3ssal/cs-benha-schedule/actions/workflows/ci.yml)
[![License: MIT OR Apache-2.0](https://img.shields.io/badge/license-MIT%20OR%20Apache--2.0-blue.svg)](#license--الترخيص)

> **Demo data / بيانات تجريبية:** The currently published timetable is
> synthetic demo data for illustration and testing. It is **not** an official
> or current FCAI Benha timetable. / الجدول المنشور حاليًا بيانات تجريبية
> للعرض والاختبار فقط، وليس جدولًا رسميًا أو حاليًا.

An Arabic/English, offline-ready static PWA for browsing an FCAI Benha
lecture schedule by level, group/track and section. Vanilla HTML/CSS/JS, no
build step, no CDN and no trackers. Lecture text itself remains Arabic
because it is timetable data.

واجهة ثابتة بالعربية والإنجليزية تعمل دون اتصال بعد أول زيارة، لعرض جدول
محاضرات كلية الحاسبات والذكاء الاصطناعي بجامعة بنها حسب المستوى
والمجموعة/التخصص والسكشن. بدون build أو CDN أو متتبعات.

**Live site / الموقع:** https://el3ssal.github.io/cs-benha-schedule/

![Screenshot of the live schedule site (Arabic UI) with the yellow demo-data banner — لقطة من الموقع الحي بالعربية مع شريط البيانات التجريبية](assets/screenshot.png)

## Features / المميزات

- Arabic RTL and English LTR interface with a language toggle.
- Level → group/track → section selection, saved locally and shareable by URL.
- Today and week views, print/PDF, and PWA offline support.
- Calendar (.ics) export for the whole selection or a single course,
  generated offline in the browser; a visible data last-updated stamp.
- Split data loading: startup fetches a small index, lecture events load
  per level on demand, so cheap phones never parse the whole timetable.
- Python validation/import/override/diff pipeline with pytest and CI gates.
- Honest demo labelling until reviewed real timetable data is published.

- واجهة عربية RTL وإنجليزية LTR مع مفتاح تبديل لغة.
- اختيار المستوى ثم المجموعة/التخصص ثم السكشن، محفوظ محليًا وقابل للمشاركة برابط.
- عرض اليوم والأسبوع والطباعة/PDF ودعم PWA دون اتصال.
- خط تحقق واستيراد وتعديلات وفروقات بـ Python مع pytest وبوابات CI.

## Run locally / التشغيل المحلي

```bash
python -m http.server 8000 --directory docs
# open http://127.0.0.1:8000/
```

The published site lives in `docs/` for GitHub Pages `main:/docs`.

## Tests / الاختبارات

```bash
pip install --require-hashes -r requirements.lock
python -m pytest -q
ruff check tools tests scripts
python scripts/check_site.py
node --check docs/js/app.js && node --check docs/js/data.js && node --check docs/sw.js
```

## Data / البيانات

- Published demo data: `docs/data/schedule.json` + `docs/data/meta.json`,
  plus generated split files `docs/data/index.json` and
  `docs/data/level-<n>.json` (regenerate with `tools/split_schedule.py`
  after any data write; CI fails if they drift from `schedule.json`).
- Reviewed manual overrides: `data/overrides.json`.
- Schema and update rules: [`documentation/DATA_CONTRACT.md`](documentation/DATA_CONTRACT.md).
- Term cycle: [`documentation/TERM_UPDATE.md`](documentation/TERM_UPDATE.md).

Real data updates require a cited current source, human review of any
AI-extracted JSON, validation, tests and a pull request. The demo label may
only be removed when verified semester/source/date information replaces it.

تحديث البيانات الحقيقية يحتاج مصدرًا حاليًا موثقًا ومراجعة بشرية لأي JSON
مستخرج بالذكاء الاصطناعي، ثم تحققًا واختبارات وPull Request.

## Optional Google Sheets overrides

`tools/sheet_sync.py` can pull reviewed overrides from a Google Sheet and
push a display mirror after overrides are applied. CI only pulls when
`SHEET_ID` and `GOOGLE_SERVICE_ACCOUNT_JSON` secrets exist, scopes those
secrets to the sync step, validates the result, and never writes to `main`.
A Sheet-only change still needs a reviewed commit/PR to publish.

## Archived upload endpoint

The former Apps Script PDF-upload code was not deployed and has been removed
from the public repository. It must not be deployed as written; see
[`documentation/GAS_ARCHIVE.md`](documentation/GAS_ARCHIVE.md).

## Limitations / الحدود

- Current data is demo-only and must not be used as a real timetable.
- This is an unofficial student project, not a Benha University/FCAI channel.

## Contributing and support / المساهمة والدعم

See [`CONTRIBUTING.md`](CONTRIBUTING.md), [`SUPPORT.md`](SUPPORT.md) and
[`SECURITY.md`](SECURITY.md).

## License / الترخيص

Project code is dual-licensed under **MIT OR Apache-2.0**; see
[`LICENSE-MIT`](LICENSE-MIT) and [`LICENSE-APACHE`](LICENSE-APACHE).
The licence covers project code, not any faculty timetable data. Bundled
Cairo font subsets and demo-data notices are in
[`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).

كود المشروع مرخص ترخيصًا مزدوجًا **MIT OR Apache-2.0**. الترخيص يخص كود
المشروع لا بيانات جدول الكلية.
