# Changelog

All notable changes to this project will be documented here. The format is
based on Keep a Changelog. No releases have been published yet.

## Unreleased

- Calendar (.ics) export per course and for the whole selection, a visible
  data last-updated stamp, and per-level split data loading (index +
  `level-<n>.json`, lazy-loaded; service worker caches visited levels).
- Icon background changed from blue to white (green calendar glyph on a
  white tile with a yellow bottom edge) across the site header, favicons,
  PWA icons, README and social/OG card.

- Formatter adopted for JS/CSS: pinned Prettier 3.10.2 config
  (`.prettierrc.json` + `.prettierignore`, code-only scope) checked
  in CI; existing JS/CSS reformatted mechanically, no behavior change.
- Python formatted with Ruff (`ruff format --check` in CI) and
  browser-logic tests added (`tests-js/app.test.mjs`), run in CI.

### Changed
- Moved the published PWA to `docs/` for GitHub Pages `main:/docs`.
- Replaced the published timetable with clearly labelled synthetic demo data.
- Added Arabic/English UI and README, demo banners and social metadata.
- Archived internal planning docs and the undeployed Apps Script endpoint
  outside the public repository.
- Hardened validation, overrides, diff, Sheet sync, service worker and CI.
- Added dual MIT OR Apache-2.0 licensing for project code and community files.
