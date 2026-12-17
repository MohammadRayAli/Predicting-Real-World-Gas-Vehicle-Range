'use strict';
const $ = id => document.getElementById(id);
const ids = ['speed','mpg','remaining','reserve','temperature','wind','grade','crosswind','mass','cda','rolling','efficiency','overhead','pressure','fuelEnergy'];
let last = null;
function clearResults() {
  last = null;
  for (const id of ['physics-range','baseline-range','budget','consumption','model-mpg','density','wheel']) $(id).textContent = '—';
  $('downhill').classList.add('hidden'); $('export').disabled = true;
}
function showResults(e) {
  if (e) e.preventDefault();
  try {
    const inputs = Object.fromEntries(ids.map(id => [id, $(id).value.trim() === '' ? NaN : Number($(id).value)]));
    const result = RangeModel.calculate(inputs);
    $('physics-range').textContent = result.physics.toFixed(1); $('baseline-range').textContent = result.baseline.toFixed(1);
    $('budget').textContent = result.budget.toFixed(2)+' gal'; $('consumption').textContent = (result.gallonsPerMile*100).toFixed(2)+' gal / 100 mi';
    $('model-mpg').textContent = result.modelMpg.toFixed(1)+' MPG'; $('density').textContent = result.rho.toFixed(3)+' kg/m³'; $('wheel').textContent = result.wheel.toFixed(2)+' kW';
    $('downhill').classList.toggle('hidden',result.wheel>0); $('error').classList.add('hidden');
    last = {vehicle:$('vehicle').value, manufacturer_year:$('maker_year').value, manufacturer_trim:$('maker_trim').value, year:$('maker_year').value, configuration_id:$('vehicle_config').value, configuration:$('vehicle_config').selectedOptions[0]?.textContent || '', ...inputs,...result}; $('export').disabled = false;
  } catch (err) { clearResults(); $('error').textContent=err.message; $('error').classList.remove('hidden'); }
}
$('form').addEventListener('submit',showResults);
$('form').addEventListener('input',()=>{clearResults(); $('error').classList.add('hidden');});
$('form').addEventListener('change',clearResults);
$('reset').addEventListener('click',()=>{ $('form').reset(); $('error').classList.add('hidden'); showResults(); });
$('export').addEventListener('click',()=>{ if(!last)return; const escape=v=>'"'+String(v).replaceAll('"','""')+'"'; const csv='field,value\r\n'+Object.entries(last).map(([k,v])=>escape(k)+','+escape(v)).join('\r\n'); const url=URL.createObjectURL(new Blob([csv],{type:'text/csv'})); const a=document.createElement('a'); a.href=url; a.download='gas-range-scenario.csv'; a.click(); setTimeout(()=>URL.revokeObjectURL(url),1000); });
$('theme-toggle').addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('gas-theme',t)}catch(e){} syncTheme();});
function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';$('theme-toggle').textContent=dark?'☀ Light':'☾ Dark';$('theme-toggle').setAttribute('aria-pressed',String(dark));}
syncTheme(); showResults();

// Both catalogs are bundled locally, so the year list is populated immediately.
const family = $('vehicle'), makerYear = $('maker_year'), makerTrim = $('maker_trim');
const config = $('vehicle_config'), reference = $('vehicle_reference'), makerReference = $('maker_reference');
const manufacturerCatalog = window.MANUFACTURER_TRIMS, catalog = window.EPA_CATALOG;
function resetSelect(select, label) { select.replaceChildren(new Option(label, '')); select.disabled = true; }
function setFamily() {
  resetSelect(makerYear, 'Choose a vehicle first'); resetSelect(makerTrim, 'Choose a year first'); resetSelect(config, 'Choose a year first');
  reference.textContent = 'Choose a family, year and configuration to view EPA reference ratings. Calculator inputs remain custom assumptions.';
  makerReference.textContent = 'Choose a family to view manufacturer-sourced trims and model designations.';
  if (!manufacturerCatalog || !catalog) { makerReference.textContent = 'Vehicle data could not be loaded. Please reload the page.'; return; }
  const records = catalog[family.value]; const maker = manufacturerCatalog[family.value];
  if (!records && !maker) return;
  const years = new Set([...(records || []).map(r => r.year), ...Object.keys(maker || {})]);
  makerYear.replaceChildren(new Option('Choose a year', ''));
  [...years].sort((a,b) => Number(b)-Number(a)).forEach(y => makerYear.add(new Option(y,y)));
  makerYear.disabled = false;
  makerReference.textContent = 'Choose a year to view available manufacturer trims and model designations.';
}
function configLabel(r) {
  return [r.model, r.drive, r.displ ? r.displ+' L' : '', r.cylinders ? r.cylinders+' cyl' : '', r.trany, r.atvType, '#'+r.id].filter(Boolean).join(' · ');
}
function setYear() {
  resetSelect(makerTrim,'Choose a year first'); resetSelect(config,'Choose a year first');
  const year=makerYear.value;
  if (!year) { makerReference.textContent='Choose a year to view available manufacturer trims and model designations.'; reference.textContent='Choose a year and configuration to view EPA reference ratings.'; return; }
  const record=manufacturerCatalog?.[family.value]?.[year];
  if (record) {
    makerTrim.replaceChildren(new Option('Choose a trim / model',''));
    record.trims.forEach(t=>makerTrim.add(new Option(t,t))); makerTrim.disabled=false; showMakerReference();
  } else { makerTrim.replaceChildren(new Option('Not yet researched','')); makerReference.textContent='Manufacturer trims for this year have not yet been researched. This does not mean trims were unavailable.'; }
  const records=(catalog?.[family.value] || []).filter(r=>r.year===year);
  if (records.length) { config.replaceChildren(new Option('Choose a configuration','')); records.forEach(r=>config.add(new Option(configLabel(r),r.id))); config.disabled=false; reference.textContent='Choose an EPA configuration to view reference ratings. Calculator inputs remain custom assumptions.'; }
  else { config.replaceChildren(new Option('No EPA record in snapshot','')); reference.textContent='No matching EPA configuration was found in this snapshot.'; }
}
function showMakerReference() {
  const record=manufacturerCatalog?.[family.value]?.[makerYear.value]; if (!record) return;
  makerReference.replaceChildren(); const strong=document.createElement('strong'); strong.textContent=`${makerYear.value} ${family.value}${makerTrim.value ? ' — '+makerTrim.value : ''}`;
  makerReference.append(strong,document.createElement('br'),document.createTextNode(`${record.kind}. ${record.note} `));
  const link=document.createElement('a'); link.href=record.source; link.target='_blank'; link.rel='noopener noreferrer'; link.textContent='Manufacturer source ↗'; makerReference.append(link);
}
function setConfig() {
  const record=catalog?.[family.value]?.find(r=>r.id===config.value && r.year===makerYear.value);
  if (!record) { reference.textContent='Choose an EPA configuration to view reference ratings.'; return; }
  reference.replaceChildren(); const strong=document.createElement('strong'); strong.textContent=`${record.year} ${record.model}`; reference.append(strong,document.createElement('br'));
  reference.append(document.createTextNode(`EPA reference: ${record.city08} city / ${record.highway08} highway / ${record.comb08} combined MPG · ${record.fuelType}${record.atvType ? ' · '+record.atvType : ''}. `));
  const link=document.createElement('a'); link.href=`https://www.fueleconomy.gov/feg/Find.do?action=sbs&id=${encodeURIComponent(record.id)}`; link.textContent='View EPA record'; link.target='_blank'; link.rel='noopener noreferrer'; reference.append(link);
  if (record.atvType.toLowerCase().includes('hybrid')) reference.append(document.createTextNode(' Hybrid reference only: this calculator does not model hybrid powertrains.'));
  if (record.fuelType.includes('E85')) reference.append(document.createTextNode(' Flex-fuel reference: this calculator assumes gasoline, not E85.'));
}
family.addEventListener('change',setFamily); makerYear.addEventListener('change',setYear); makerTrim.addEventListener('change',showMakerReference); config.addEventListener('change',setConfig); $('reset').addEventListener('click',setFamily);
setFamily();
