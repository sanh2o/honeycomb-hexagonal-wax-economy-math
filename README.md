# Why Bees Built Hexagons (Hales Proof)

> **Why hexagons instead of squares, triangles, or circles? How much beeswax did evolution actually save?**

For unit-area tiling cells, hexagons cut shared wall perimeter to 1.861 (vs. 2.000 squares, 2.280 triangles) — saving 6.9% of every gram of beeswax, proven globally optimal only in 1999!

- **Live interactive site:** [https://sanh2o.github.io/honeycomb-hexagonal-wax-economy-math/](https://sanh2o.github.io/honeycomb-hexagonal-wax-economy-math/)
- **Study ID:** Tier 3 `#420` · Wild animal, insect & biomechanical engineering · Parent: `RetroEngineering`
- **Coverage:** GLOBAL, EU, IN, US

## Practical takeaway

- Hexagonal lattices give aerospace panels, cardboard cores, and cell-tower grids the highest stiffness-to-weight ratio.
- Circle packing wastes 9.3% of floor/shipping space — always switch cylindrical cans to hexagonal packing where possible!

## Reproduce locally

```bash
python3 scripts/build_data.py
node --test tests/model.test.mjs
python3 scripts/qa_domain.py
node scripts/results.mjs
```

Generated numbers and commentary are written deterministically to [`results/RESULTS.md`](results/RESULTS.md) and [`results/results.csv`](results/results.csv). Zero LLM calls run in this pipeline.

## What this calculation cannot say

- 2D cross-section omits the 3D rhombic dodecahedron bottom cap where bees share bases back-to-back.

## License

MIT License — see [`LICENSE`](LICENSE).
