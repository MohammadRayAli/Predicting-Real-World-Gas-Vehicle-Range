# Manufacturer trim and model references

Curated 17 December 2026 from manufacturer U.S. press releases and reference guides. Each year in `manufacturer_trims.json` links directly to the source used, and the UI shows the citation and any powertrain/coverage caveats. This is **initial, incomplete coverage**, not every trim or year; do not infer availability in missing years. Manufacturer model names (especially Mercedes-Benz) are distinguished from retail equipment levels. No manufacturer selection is mapped automatically to an EPA configuration or used to alter any model input.

| Family | Researched model years | Coverage caveat |
| --- | --- | --- |
| Toyota RAV4 | 2025 | Gas grades; hybrids excluded |
| Honda CR-V | 2025, 2026 | Gas trims; hybrids excluded |
| Volkswagen Tiguan | 2025, 2026 | Listed trims |
| Mercedes-Benz GLC | 2023 | GLC 300 SUV models and equipment levels; mild hybrid, no AMG or Coupe mapping |
| Mercedes-Benz GLB | 2026 | Manufacturer model names, not equipment packages |
| Volkswagen Atlas | 2025, 2026 | Atlas only, excludes Cross Sport |
| Chevrolet Traverse | 2024, 2026 | Selected redesigned Traverse trims; excludes Limited |
| GMC Terrain | 2025, 2026 | 2026 source explicitly names AT4 and Denali; not a complete 2026 lineup |
| Cadillac Escalade | 2025 | Gas Escalade, not electric IQ |
| Mercedes-Benz GL | 2016 | Gas models; diesel excluded |
| Mercedes-Benz GLS | 2026, 2027 | GLS 450/580 models; incomplete AMG/Maybach coverage; mild hybrid |

Manufacturer statements may be preliminary, change during a model year, or omit special editions. Source model year does not guarantee a particular configuration, drivetrain, tank, or MPG for a specific car. More research using dated manufacturer brochures or archived pricing/specification guides is needed for remaining years, special editions, powertrains, and trim-to-EPA mappings. EPA reference records remain separately documented in [VEHICLE_SOURCES.md](VEHICLE_SOURCES.md).

The browser loads prebuilt JavaScript bundles synchronously so selecting a family immediately shows the union of manufacturer-researched years and years from the EPA mirror. The latter are not directly manufacturer-verified. Trim data is only shown when researched from the manufacturer. After changing either JSON catalog, regenerate both bundles with `python3 tools/build_manufacturer_bundle.py`.
