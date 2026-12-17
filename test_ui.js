const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
class Element {
  constructor() { this.value=''; this.options=[]; this.handlers={}; this.classList={add(){},remove(){},toggle(){}}; this.disabled=false; this.textContent=''; }
  addEventListener(type, fn) { (this.handlers[type] ||= []).push(fn); }
  fire(type) { for (const fn of this.handlers[type] || []) fn({preventDefault(){}}); }
  replaceChildren(...children) { this.options=children; this.value=children[0]?.value || ''; }
  add(option) { this.options.push(option); }
  setAttribute() {}
  append() {}
  get selectedOptions() { return this.options.filter(o=>o.value===this.value); }
}
const els={}; const document={getElementById(id){return els[id] ||= new Element();},createElement(){return new Element();},createTextNode(text){return {text};},documentElement:{dataset:{theme:'light'}}};
class Option { constructor(text,value) {this.textContent=text;this.value=value;} }
const ids=['speed','mpg','remaining','reserve','temperature','wind','grade','crosswind','mass','cda','rolling','efficiency','overhead','pressure','fuelEnergy'];
const values=[65,27,12,2,68,0,0,0,1800,.85,.01,25,5,101325,33.5]; ids.forEach((id,i)=>document.getElementById(id).value=String(values[i]));
const ctx={document,Option,window:{MANUFACTURER_TRIMS:JSON.parse(fs.readFileSync('data/manufacturer_trims.json')),EPA_CATALOG:JSON.parse(fs.readFileSync('data/vehicle_catalog.json'))},RangeModel:require('./model.js'),localStorage:{setItem(){}},console};
vm.runInNewContext(fs.readFileSync('app.js','utf8'),ctx);
els.vehicle.value='Toyota RAV4'; els.vehicle.fire('change');
assert.ok(els.maker_year.options.some(o=>o.value==='1996')); assert.ok(els.maker_year.options.some(o=>o.value==='2025'));
els.maker_year.value='2025'; els.maker_year.fire('change'); assert.ok(els.maker_trim.options.some(o=>o.value==='XLE')); assert.ok(els.vehicle_config.options.length>1);
els.maker_year.value='1996'; els.maker_year.fire('change'); assert.equal(els.maker_trim.disabled,true); assert.match(els.maker_reference.textContent,/not yet been researched/); assert.ok(els.vehicle_config.options.length>1);
els.vehicle.value='Mercedes-Benz GL'; els.vehicle.fire('change'); assert.ok(els.maker_year.options.some(o=>o.value==='2016')); assert.ok(!els.maker_year.options.some(o=>o.value==='2025'));
console.log('Year selector tests passed');
