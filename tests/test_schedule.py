"""Consistency tests for the published demo schedule (quality gate).

Counts are dynamic from meta.json so a legitimate data update does not need
hand-edited constants. The reference fixture is no longer a golden gate.
"""

import json
from pathlib import Path

from tools.import_schedule import EXPECTED_DAYS, validate

ROOT = Path(__file__).resolve().parents[1]
SCHEDULE_PATH = ROOT / "docs" / "data" / "schedule.json"
META_PATH = ROOT / "docs" / "data" / "meta.json"
REFERENCE_PATH = ROOT / "tests" / "fixtures" / "reference-data.json"


def load_json(path: Path) -> dict:
    return json.loads(path.read_text(encoding="utf-8"))


def test_demo_data_is_labelled_and_nonempty() -> None:
    schedule = load_json(SCHEDULE_PATH)
    meta = load_json(META_PATH)
    assert meta["source"] == "demo"
    assert meta["status"] == "demo"
    assert len(schedule["events"]) == meta["events_count"] > 0
    assert len(schedule["students"]) == meta["students_count"] > 0
    assert all("تجريبية" in event["text"] or "Demo" in event["text"] for event in schedule["events"])


def test_schema_consistency() -> None:
    schedule = load_json(SCHEDULE_PATH)
    errors, _warnings = validate(schedule)
    assert errors == []
    assert schedule["days"] == EXPECTED_DAYS
    seen_keys = set()
    for event in schedule["events"]:
        key = (
            event["day"],
            event["level"],
            event["group"],
            event["track"],
            event["section"],
            event["start"],
        )
        assert key not in seen_keys
        seen_keys.add(key)
        assert schedule["pages"][str(event["page"])] == event["day"]


def test_meta_consistency() -> None:
    schedule = load_json(SCHEDULE_PATH)
    meta = load_json(META_PATH)
    for key in (
        "generated_at",
        "payload_sha256",
        "events_count",
        "students_count",
        "source",
    ):
        assert key in meta, f"meta.json missing key {key!r}"
    assert meta["events_count"] == len(schedule["events"])
    assert meta["students_count"] == len(schedule["students"])
