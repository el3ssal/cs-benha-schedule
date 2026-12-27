"""Per-level split data must mirror the canonical schedule.json."""

import json
from pathlib import Path

from tools.split_schedule import split_schedule, write_split

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "docs" / "data"


def load_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def test_split_mirrors_schedule() -> None:
    schedule = load_json(DATA / "schedule.json")
    files = split_schedule(schedule)
    index = files["index.json"]
    assert index["days"] == schedule["days"]
    assert index["students"] == schedule["students"]
    assert index["pages"] == schedule["pages"]
    assert index["levels"] == sorted({event["level"] for event in schedule["events"]})
    merged = []
    for level in index["levels"]:
        payload = files[f"level-{level}.json"]
        assert payload["level"] == level
        assert payload["events"]
        assert all(event["level"] == level for event in payload["events"])
        merged.extend(payload["events"])
    key = lambda event: json.dumps(event, sort_keys=True)  # noqa: E731
    assert sorted(map(key, merged)) == sorted(map(key, schedule["events"]))


def test_published_split_files_match_schedule() -> None:
    schedule = load_json(DATA / "schedule.json")
    for name, payload in split_schedule(schedule).items():
        assert load_json(DATA / name) == payload, f"{name} drifted; run tools/split_schedule.py"


def test_write_split_roundtrip(tmp_path: Path) -> None:
    schedule = load_json(DATA / "schedule.json")
    written = write_split(schedule, tmp_path)
    assert {path.name for path in written} == set(split_schedule(schedule))
    for name, payload in split_schedule(schedule).items():
        assert load_json(tmp_path / name) == payload
