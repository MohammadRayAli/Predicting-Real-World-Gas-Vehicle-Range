# Vehicle reference catalog

This is an **incomplete research reference**, not a verified retail-trim catalog. The model-year and configuration selectors use records attributed to EPA/DOE in a pinned third-party CSV mirror, not a directly verified agency download. EPA model strings sometimes name a trim, but often represent powertrain/drivetrain configurations that cover multiple retail trims. There is no complete trim mapping, and missing configurations should not be interpreted as proof that a trim did not exist. Records are reference-only; none of their ratings change the calculator inputs.

## Provenance

- Official source and field documentation: [FuelEconomy.gov downloads](https://www.fueleconomy.gov/feg/download.shtml), [vehicle fields](https://www.fueleconomy.gov/feg/ws/).
- Mirror: [vehicles.csv at commit 125bfa9325567fb4cfcf99339bb4c515ed692c22](https://github.com/Siddharth-Dhumal/supercars-final-project/blob/125bfa9325567fb4cfcf99339bb4c515ed692c22/vehicles.csv). CSV SHA-256 `b8d177982bdee2decec93e06f83dfbae00bb791fcacb3ecac265447e0c59c23a`. The mirror's attribution has not been independently verified against the agency data. Extracted 17 December 2026; source created/modified timestamps are retained per record. Ratings can be revised; this snapshot is not necessarily current.
- Each record links to its FuelEconomy.gov ID. City, highway and combined MPG are source `city08`, `highway08`, and `comb08` for the primary fuel, not a constant-speed measurement or physics calibration. Flex-fuel entries show gasoline ratings, not E85 ratings.

## Included records and limitations

| Family | Model years in snapshot | Records |
|---|---:|---:|
| Toyota RAV4 | 1996–2026 | 162 |
| Honda CR-V | 1997–2027 | 94 |
| Volkswagen Tiguan | 2009–2027 | 56 |
| Mercedes-Benz GLC | 2016–2027 | 39 |
| Mercedes-Benz GLB | 2020–2026 | 14 |
| Volkswagen Atlas | 2018–2027 | 59 |
| Chevrolet Traverse | 2009–2027 | 42 |
| GMC Terrain | 2010–2027 | 77 |
| Cadillac Escalade | 1999–2027 | 101 |
| Mercedes-Benz GL | 2007–2016 | 22 |
| Mercedes-Benz GLS | 2017–2027 | 28 |

These are source-record counts, not counts of distinct retail trims. Extraction matches source make and family model prefixes; it includes Atlas Cross Sport, Escalade ESV/EXT and GLC Coupe, but may omit related records listed under other manufacturer or model names. Electric and diesel entries are excluded. Gasoline hybrids, plug-in hybrids and flex-fuel configurations are included as **reference only**; the calculator does not model hybrid operation or E85. Some recent model years are preliminary. No claims are made about availability or completeness.

Reproduce: obtain the exact pinned CSV and run `python3 tools/import_catalog.py /path/to/vehicles.csv`. The importer checks the hash and emits only matching records; the full source dataset is not stored here. To fulfill a complete retail-trim request, check each model year against dated manufacturer brochures, map each trim to applicable EPA configurations, record sources and exceptions, and check the latest agency data. Do not infer this mapping from the EPA model name alone.
