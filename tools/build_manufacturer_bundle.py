#!/usr/bin/env python3
"""Bundle the curated manufacturer data for synchronous use in the browser."""
import json
from pathlib import Path
root = Path(__file__).resolve().parent.parent
source = root / 'data' / 'manufacturer_trims.json'
output = root / 'data' / 'manufacturer_trims.js'
data = json.loads(source.read_text(encoding='utf-8'))
output.write_text('// Generated from manufacturer_trims.json by tools/build_manufacturer_bundle.py.\n'
                  'window.MANUFACTURER_TRIMS = ' + json.dumps(data, ensure_ascii=True, separators=(',', ':')) + ';\n', encoding='utf-8')

# Build the EPA-mirror bundle as well, for an instant shared year selector.
source = root / 'data' / 'vehicle_catalog.json'
output = root / 'data' / 'vehicle_catalog.js'
data = json.loads(source.read_text(encoding='utf-8'))
output.write_text('// Generated from vehicle_catalog.json.\n'
                  'window.EPA_CATALOG = ' + json.dumps(data, ensure_ascii=True, separators=(',', ':')) + ';\n', encoding='utf-8')
