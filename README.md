# Predicting-Real-World-Gas-Vehicle-Range

# Predicting Real-World Gas Vehicle Range

Gas Range Lab is a research prototype by Mohammad Rayyan Ali, inspired by
[Predicting Real-World EV Range](https://github.com/MohammadRayAli/Predicting-Real-World-EV-Range).

The project explores how driving conditions can affect the estimated range of
gasoline vehicles. It compares a fixed miles-per-gallon estimate with an
experimental physics-based estimate.

## Features

- Select from 11 vehicle families and available model years
- View limited manufacturer-sourced trim and model references
- Explore EPA configuration and fuel-economy references
- Adjust fuel, speed, wind, road grade, and physics assumptions
- Download scenario results as a CSV file

## Try the prototype

1. Download and extract the source code from the
   [1.0 Beta prerelease](https://github.com/MohammadRayAli/Predicting-Real-World-Gas-Vehicle-Range/releases/tag/v1.0.0-beta.1).
2. Open a terminal in the extracted folder.
3. Run `python3 -m http.server 8000`.
4. Open `http://127.0.0.1:8000` in your browser.

## Important limitations

**This is an unvalidated research and education prototype. Do not use it for
navigation, refueling, or safety decisions.**

Vehicle physics inputs are illustrative, not verified specifications.
Manufacturer trim coverage is incomplete, and the EPA reference catalog comes
from a third-party mirror that has not been independently verified against the
agency source. The model does not simulate traffic, acceleration, cold starts,
or hybrid powertrains.

Actual fuel economy and range can differ substantially from these estimates.
