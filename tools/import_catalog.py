#!/usr/bin/env python3
"""Extract reference configurations from a pinned third-party EPA CSV mirror."""
import csv, hashlib, json, re, sys
from pathlib import Path
SHA='b8d177982bdee2decec93e06f83dfbae00bb791fcacb3ecac265447e0c59c23a'
source=Path(sys.argv[1]); raw=source.read_bytes()
if hashlib.sha256(raw).hexdigest()!=SHA: raise SystemExit('Unexpected CSV hash; review provenance before importing.')
families=[('Toyota RAV4','Toyota',r'^RAV4\b'),('Honda CR-V','Honda',r'^CR-V\b'),('Volkswagen Tiguan','Volkswagen',r'^Tiguan\b'),('Mercedes-Benz GLC','Mercedes-Benz',r'^GLC\d'),('Mercedes-Benz GLB','Mercedes-Benz',r'^GLB\d'),('Volkswagen Atlas','Volkswagen',r'^Atlas\b'),('Chevrolet Traverse','Chevrolet',r'^Traverse\b'),('GMC Terrain','GMC',r'^Terrain\b'),('Cadillac Escalade','Cadillac',r'^Escalade\b'),('Mercedes-Benz GL','Mercedes-Benz',r'^GL\d'),('Mercedes-Benz GLS','Mercedes-Benz',r'^GLS\d')]
results={name:[] for name,_,_ in families}
with source.open(newline='',encoding='utf-8') as f:
 for row in csv.DictReader(f):
  # Include gasoline, flex-fuel and gasoline hybrids for reference, not EV or diesel.
  if row['fuelType1'] not in ('Regular Gasoline','Premium Gasoline','Midgrade Gasoline'): continue
  if row['atvType'] in ('EV','eFCV'): continue
  for name,make,pattern in families:
   if row['make']==make and re.search(pattern,row['model'],re.I):
    results[name].append({k:row[k] for k in ('id','year','model','drive','trany','displ','cylinders','fuelType','atvType','city08','highway08','comb08','createdOn','modifiedOn')}); break
for rows in results.values(): rows.sort(key=lambda x:(-int(x['year']),x['model'],x['drive'],x['trany'],x['displ'],int(x['id'])))
Path('data/vehicle_catalog.json').write_text(json.dumps(results,indent=2)+'\n')
print('\n'.join(f'{k}: {len(v)} records, {min(int(r["year"]) for r in v)}–{max(int(r["year"]) for r in v)}' for k,v in results.items()))
