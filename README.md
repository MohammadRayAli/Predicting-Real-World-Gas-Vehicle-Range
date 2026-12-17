# Gas Range Lab — research prototype

A local browser prototype inspired by [EV Range Lab](https://github.com/MohammadRayAli/Predicting-Real-World-EV-Range). It compares a fixed historical-MPG baseline with an experimental steady-speed gasoline model.

**Unvalidated, research and education only. Do not use for navigation, refueling, or safety decisions.** The requested vehicle families include a limited manufacturer-sourced model-year and retail trim/model reference, plus separate EPA configuration selectors with reference MPG ratings from a pinned third-party mirror. EPA configurations are not a complete list of retail trims; the catalog has not been independently checked against the agency source. Tank capacities and vehicle-specific physics specifications are not supplied. Selecting a vehicle does not change any inputs. See [catalog sources and coverage](data/VEHICLE_SOURCES.md). The example values are generic assumptions, not measurements.

## Run locally

Run `python3 -m http.server 8000` in this directory, then open `http://127.0.0.1:8000`. No dependencies, account or network calls are required. Inputs and results remain in the browser; the optional CSV is generated locally. For use on a trusted network, choose an appropriate server bind address and understand that other devices can access the files.

Run tests with `node test_model.js` and `node test_ui.js` (Node.js required for tests only).

## Model limitations

Fuel above reserve is multiplied by historical MPG for the baseline. The physics estimate combines aerodynamic, rolling and grade forces with a user-entered effective fuel overhead and incremental fuel-to-wheel efficiency. Fuel consumption is extrapolated at constant speed, grade, wind and temperature. Gasoline/E10 energy content is illustrative; [DOE AFDC](https://afdc.energy.gov/fuels/properties) documents variation. Ambient temperature affects air density only; warm-up and HVAC changes are not simulated.

No stop-and-go, acceleration, gear changes, engine maps, fuel cut, engine braking or hybrid operation are modeled. Downhill estimates are especially unreliable. The model is not calibrated against real-world data, and the fuel gauge may not reliably indicate usable fuel. See [RESEARCH_PLAN.md](RESEARCH_PLAN.md) for equations, data sources and the proposed validation strategy.

Manufacturer trim/model coverage is deliberately incomplete: currently 2023 GLC, 2016 GL, and selected 2024–2027 model years for the other families. See [manufacturer coverage](data/MANUFACTURER_SOURCES.md). The single year selector combines the locally bundled manufacturer years with years in the third-party EPA mirror. The mirror has not been verified against the original agency file. Manufacturer trims are not mapped to EPA configurations; check the underlying sources before assuming a match.
