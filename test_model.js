const assert = require('node:assert/strict');
const {calculate} = require('./model.js');
const x={speed:65,mpg:27,remaining:12,reserve:2,temperature:68,wind:0,crosswind:0,grade:0,mass:1800,cda:.85,rolling:.01,efficiency:25,overhead:5,pressure:101325,fuelEnergy:33.5};
const a=calculate(x); assert.equal(a.baseline,270); assert.equal(a.budget,10); assert.ok(a.physics>0); assert.ok(Math.abs(a.physics*a.gallonsPerMile-10)<1e-10);
assert.ok(calculate({...x,speed:75}).physics<a.physics); assert.ok(calculate({...x,wind:10}).physics<a.physics); assert.ok(calculate({...x,grade:3}).physics<a.physics);
assert.equal(calculate({...x,remaining:2}).physics,0); assert.throws(()=>calculate({...x,reserve:13})); assert.throws(()=>calculate({...x,speed:0})); assert.throws(()=>calculate({...x,mpg:NaN}));
const downhill=calculate({...x,grade:-10}); assert.ok(downhill.wheel<0 && downhill.gallonsPerMile>0);
console.log('Model tests passed');
