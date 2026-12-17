# Gas Vehicle Range Lab: research and implementation plan

Status: proposal, 17 December 2026. No model or dataset has been implemented or validated in this repository. The existing [EV Range Lab](https://github.com/MohammadRayAli/Predicting-Real-World-EV-Range) is the conceptual starting point: a local, standard-library Python calculator comparing a fixed baseline with a steady-condition physics estimate. Its battery, regeneration and HVAC assumptions cannot simply be relabeled as gasoline assumptions.

## Goal and scope

Estimate distance to a user-defined fuel reserve for a conventional gasoline passenger car or light truck under explicit, constant driving conditions. Compare a fixed-MPG baseline with a transparent, experimental physics-based estimate. Start with U.S. gallons, miles and mph; retain SI internally. Custom inputs first, with optional sourced vehicle references later. The first model is **not validated** and must be labeled research/education only—not a basis for navigation, refueling or safety decisions. Dashboard distance-to-empty is not ground truth.

**Proposed boundaries:** gasoline-only, non-hybrid vehicles; warm engine; constant speed above zero; no stops, acceleration, gear changes, route simulation or engine shutoff. Hybrids, PHEVs, diesel, E85, traffic, cold starts and transient engine maps need separate models. No prediction of accuracy until tested. A sustained hill, particularly a descent, is a mathematical scenario, not a plausible whole route.

## Model design

### 1. Fuel budget and baseline

- Inputs: estimated fuel remaining in U.S. gallons and reserve in gallons. Require finite values and `0 <= reserve <= remaining`; an optional tank capacity may help estimate remaining fuel but a dashboard gauge is not a calibrated volume measurement. Warn about uncertainty, unusable fuel and pump/instrument variation.
- Available fuel = remaining − reserve. Fixed baseline miles = available fuel × user-entered historical MPG (positive). Display its source and warn that it does not respond to scenario changes. EPA MPG may be offered separately as a *reference* baseline, not as a measured vehicle-specific efficiency.
- Zero available fuel gives zero range. For a distance-weighted city/highway blend, compute MPG as `1 / (city_fraction / city_mpg + (1 - city_fraction) / highway_mpg)`, not an arithmetic average. EPA's 55/45 mixture is a standardized reference, not necessarily the user's route.

### 2. Illustrative steady-speed physics

At speed `v > 0` m/s, signed along-road headwind `h` (positive headwind), crosswind `w`, road grade `g` (rise/horizontal run), total mass `m`, rolling coefficient `Crr`, drag area `CdA`, air density `rho`, and gravitational acceleration `G`:

- `theta = atan(g)`; `F_roll = m G Crr cos(theta)`; `F_grade = m G sin(theta)`.
- `F_air = 0.5 rho CdA (v + h) sqrt((v + h)^2 + w^2)`. A sufficiently strong tailwind can make this force negative. Constant CdA ignores yaw effects.
- `P_wheel = (F_roll + F_grade + F_air) v`. Derive density from explicit temperature and pressure under a dry-air assumption; no altitude lookup is implied.
- Proposed fuel-power approximation: `P_fuel = P_overhead + max(P_wheel, 0) / eta_effective`. Here `P_overhead` is an **effective fuel-energy rate** in kW covering warm engine/accessory overhead at the specified operating point; `eta_effective` is an incremental fuel-to-wheel efficiency, not standalone engine thermal efficiency. Both are user assumptions or fitted parameters, not verified defaults. Do not independently add HVAC or drivetrain losses if already captured by these parameters. A separate A/C increment, if ever added, must be calibrated on the same accounting basis.
- Fuel gallons per mile = `(P_fuel / v) × 1609.344 / E_gal`, where power is kW, speed m/s, and `E_gal` is lower heating value in kWh per U.S. gallon. Physics range = available gallons / gallons per mile. Check dimensions in code. AFDC reports gasoline/E10 LHV of 112,114–116,090 Btu/gal (about 32.9–34.0 kWh/gal); choose and disclose a value within that range rather than treating it as universal. Fuel properties vary.
- This linear engine model is deliberately crude: efficiency changes with load, RPM, gearing, temperature and vehicle controls. The positive overhead means downhill fuel use does not automatically go to zero. Deceleration fuel cut, braking, idle and engine braking are not modeled. Warn on negative wheel power; avoid claiming a realistic downhill prediction. Any parameter fitting must not imply that two parameters identify a unique engine map.

Show gallons/mile, MPG, available fuel, range, and force/power components. Validate all inputs as finite, bounded and physically meaningful; reject zero/negative speed, efficiency outside `(0, 1]`, nonpositive fuel energy and nonpositive modeled fuel consumption. Document reasonable UI limits separately. Never manufacture infinite range; return an explicit unavailable result for invalid or unsupported conditions.

## Evidence and data acquisition

1. [FuelEconomy.gov downloads](https://www.fueleconomy.gov/feg/download.shtml) and [web services/field documentation](https://www.fueleconomy.gov/feg/ws/): EPA configuration IDs, fuel type, city/highway/combined MPG and model metadata. Ratings are laboratory-derived comparison references, not measured constant-speed MPG or engine calibration data. Historical values may be revised; distinguish current revised data from original label files. Check licenses/usage terms and schema at import time; record source URL, retrieval date, version/hash, filters, and original ID. Pin snapshots externally or keep a small, documented extract rather than committing a large raw dataset. Confirm tank capacity from separately cited manufacturer documents; do not assume it is in the EPA file or infer trim correspondence.
2. [EPA testing overview](https://www.epa.gov/greenvehicles/fuel-economy-and-ev-range-testing): standardized dynamometer cycles and limitations. An EPA highway rating alone cannot identify a steady-speed power/efficiency model.
3. [DOE AFDC fuel properties](https://afdc.energy.gov/fuels/properties) and [notes](https://afdc.energy.gov/fuels/properties-notes): LHV, fuel-blend variability and units. Record chosen value and basis; don't confuse LHV and HHV or MPGe with gasoline MPG.
4. Vehicle-specific mass, CdA, Crr, transmission/engine behavior and tank capacity: find traceable manufacturer, certified coastdown or published test sources per configuration. They may be missing, incomparable, or not independently identifiable. Keep unknowns editable and labeled illustrative; no automatic verified presets without evidence. Avoid mixing coastdown coefficients with separate drag/rolling terms without reconciling what they include.
5. FuelEconomy.gov's [My MPG service](https://www.fueleconomy.gov/feg/ws/) may provide self-reported aggregate context, not controlled segment-level truth. Investigate usage terms, sampling bias and available metadata before use. Do not use it as the sole validation set for conditions it does not describe.

## Validation plan and release gates

- **Before collection:** specify target scenarios and split rules, record an analysis plan and uncertainty sources. Gather consent; minimize location and personal information. Keep raw private trip data out of Git.
- **Reference measurements:** acquire independent warm-engine steady-speed tests spanning multiple vehicles, speeds, grades, winds, loads and temperatures. Record vehicle configuration, fuel blend, tire state, duration/distance, actual speed, weather, grade, accessories and measurement method. Measure fuel consumed with calibrated instrumentation or a defensible full-to-full protocol over sufficient distance, documenting resolution and uncertainty; a dashboard estimate alone is not a reference. Short trips and filling variability can dominate error. Record exclusions and missingness.
- Split by vehicle or driver/trip group **before fitting** to avoid adjacent segments leaking into test data; retain a separate untouched test set and report coverage. Fit only on training data; use validation for model selection, lock parameters, then evaluate once on test. If too few independent vehicles/conditions exist, report feasibility only and do not claim generalization.
- Compare measured fuel use (gal/mile or gal/100 mi) and range under the same known fuel budget against both fixed historical MPG and EPA reference baselines. Report sample size, MAE, signed bias and median absolute error, plus errors by speed, grade, temperature and vehicle; quantify measurement uncertainty and bootstrap by independent vehicle/trip where sample size permits. For relative errors, state the denominator and avoid near-zero cases. Assess parameter sensitivity and gauge-volume uncertainty separately. Define accuracy targets with the owner before evaluating; do not present scenario ranges as statistical confidence intervals without calibration and coverage tests.
- **Tests before any release:** unit conversions and hand-calculated cases; fuel conservation and reserve; dimension/finite and bounds checks; baseline harmonic blend; speed/headwind/grade sensitivity within valid positive-power cases; tailwind and downhill behavior; zero fuel and invalid values; API validation and UI consistency. Property tests should use explicit regimes, not assume every environmental effect is monotonic.
- **Gate:** a first prototype may be released only with visible research-only warnings, documented assumptions, tests and provenance. Claims of predictive accuracy or trip suitability require an independent evaluation, agreed thresholds and safety review; otherwise keep the unvalidated label.

## Proposed milestones

1. Agree scope, units, fuel-budget UX, data access/privacy and evaluation targets.
2. Implement a pure Python model and tests, with custom assumptions and no vehicle catalog; review equations and unsupported scenarios.
3. Add a local browser interface modeled on EV Range Lab, clearly separating fixed and physics estimates and allowing export of assumptions/results. No background uploads by default.
4. Add a small sourced reference catalog and measured calibration data only after provenance and schema checks; never imply reference MPG or vehicle labels are validated physics presets.
5. Conduct held-out evaluation, publish limitations and only then consider more realistic engine maps, transient driving, finite hills and uncertainty intervals.

## Decisions for Mohammad

- Is the initial audience U.S. conventional gasoline vehicles, or should hybrids/international units be in scope immediately?
- Do you have access to instrumented fuel-consumption or controlled trip data, and permission to use it?
- Which vehicles and driving conditions should be evaluated first, and what error thresholds would make a result useful?
