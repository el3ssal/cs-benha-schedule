# Data contract / عقد البيانات

Published files live in `docs/data/` because GitHub Pages serves `main:/docs`:

- `schedule.json`: `{days, events, students, pages}` — the canonical
  pipeline artifact.
- `index.json` + `level-<n>.json`: generated split of `schedule.json` for
  lazy per-level loading (`tools/split_schedule.py`, also run by the
  importer). The site loads only the index at startup and one level file
  on selection; `scripts/check_site.py` fails if the split drifts.
- `meta.json`: generation time, payload SHA-256, dynamic event/student counts,
  `source`, `status`, and Arabic/English notices. `generated_at` drives the
  visible last-updated stamp. Optional `term_start`/`term_end`
  (`YYYY-MM-DD`) bound the .ics weekly recurrence; without them the export
  starts on the next weekday occurrence and repeats for 14 weeks in
  floating local time.
- `data/overrides.json`: reviewed manual overrides applied on top of an import.

## Current status

The current published schedule is synthetic **demo data** for illustration and
testing. It is not an official or current FCAI Benha timetable. The site,
README and metadata must keep that label until reviewed real data replaces it.

## Event key and schema

The unique key is `(day, level, group, track, section, start)`; `track` is
mandatory because level 3/4 section numbers restart in every track.

- Levels 1/2: `track` is `""`, `group` is a digit string.
- Levels 3/4: `group` is `null` in events and `""` in students; `track` is one
  of the allowed Arabic track names.
- Times use the 45-minute grid from 9:00 to 18:00 without leading zeros.
- Empty events/students, duplicate students/events and malformed JSON types
  are validation errors.

## Updating real data

1. Obtain a current source and record its date/origin.
2. Extract it into the schema above; any AI-extracted JSON needs human review.
3. Save the payload under `data/inbox/schedule-YYYY-MM-DD.json` locally.
4. Run `tools/import_schedule.py`, inspect the diff, run all tests, and open a PR.
5. Only after merge may the demo label be replaced with the verified source,
   semester and date.

Optional Google Sheets overrides are pulled in CI only when secrets exist;
the workflow validates them but does not write to `main`. Publishing a
Sheet-only change still requires a reviewed commit/PR.
