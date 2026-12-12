# Term update cycle / دورة تحديث الترم

1. **Source:** get the current timetable source and record semester/date.
2. **Extract:** convert it to the schema in `DATA_CONTRACT.md`; human-review
   every AI-extracted row.
3. **Import:** run `tools/import_schedule.py` into `docs/data/`.
4. **Diff:** compare with the previously published schedule and review changes.
5. **Verify:** pytest, ruff, site check, JS syntax, Arabic/English UI, mobile,
   print and offline behaviour.
6. **Publish:** merge through a PR; Pages serves `main:/docs`. Replace demo
   labels only with verified semester/source/date.
7. **Announce:** only after the live site is verified and Ahmed approves each
   platform text/image.

Trigger: a new semester timetable, a faculty correction, or Ahmed's request.
Never let demo or stale data be promoted as current.
