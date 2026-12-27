"""Split docs/data/schedule.json into per-level files for lazy loading.

The site startup fetches only data/index.json (days, pages, students and
the level list); lecture events live in data/level-<n>.json and load when
a level is selected, so cheap phones never parse the whole timetable.
schedule.json stays the canonical pipeline artifact: run this after any
import/override/sheet-sync write, and scripts/check_site.py fails if the
split files drift from it.
"""

from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path


def split_schedule(schedule: dict) -> dict[str, dict]:
    """Return {filename: payload} for index.json + one file per level."""
    levels = sorted(
        {event["level"] for event in schedule["events"]}
        | {student["level"] for student in schedule["students"]}
    )
    files: dict[str, dict] = {
        "index.json": {
            "days": schedule["days"],
            "students": schedule["students"],
            "pages": schedule["pages"],
            "levels": levels,
        }
    }
    for level in levels:
        files[f"level-{level}.json"] = {
            "level": level,
            "events": [event for event in schedule["events"] if event["level"] == level],
        }
    return files


def write_split(schedule: dict, data_dir: Path) -> list[Path]:
    written = []
    for name, payload in split_schedule(schedule).items():
        path = data_dir / name
        path.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
        )
        written.append(path)
    return written


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Write data/index.json + data/level-<n>.json from schedule.json"
    )
    parser.add_argument(
        "--schedule", default="docs/data/schedule.json", help="canonical schedule input"
    )
    parser.add_argument("--data-dir", default="docs/data", help="output directory")
    args = parser.parse_args(argv)
    try:
        schedule = json.loads(Path(args.schedule).read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"ERROR: cannot read {args.schedule}: {exc}", file=sys.stderr)
        return 1
    written = write_split(schedule, Path(args.data_dir))
    for path in written:
        print(f"wrote {path}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
