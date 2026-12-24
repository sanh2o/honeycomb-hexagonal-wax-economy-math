#!/usr/bin/env python3
"""Generate web/data/study.json for honeycomb-hexagonal-wax-economy-math."""
from __future__ import annotations

import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "web" / "data" / "study.json"

RAW_JSON = r"""{
  "meta": {
    "num": 420,
    "slug": "honeycomb-hexagonal-wax-economy-math",
    "title": "Why Bees Built Hexagons (Hales Proof)",
    "question": "Why hexagons instead of squares, triangles, or circles? How much beeswax did evolution actually save?",
    "parent": "RetroEngineering",
    "section": "V",
    "section_name": "Wild animal, insect & biomechanical engineering",
    "places": [
      "GLOBAL",
      "EU",
      "IN",
      "US"
    ],
    "note": "Parameters from published literature, engineering standards, or exact math; scenario presets are illustrative."
  },
  "shapes": [
    {
      "name": "Regular Hexagon (n=6)",
      "sides": 6,
      "tiles": true,
      "fill": 1.0
    },
    {
      "name": "Square Grid (n=4)",
      "sides": 4,
      "tiles": true,
      "fill": 1.0
    },
    {
      "name": "Equilateral Triangle (n=3)",
      "sides": 3,
      "tiles": true,
      "fill": 1.0
    },
    {
      "name": "Packed Circles (unshared)",
      "sides": 0,
      "tiles": false,
      "fill": 0.9069
    }
  ]
}"""


def main() -> None:
    data = json.loads(RAW_JSON)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT}")


if __name__ == "__main__":
    main()
