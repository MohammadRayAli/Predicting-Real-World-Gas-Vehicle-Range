(function (root) {
  'use strict';
  function calculate(x) {
    const limits = { speed:[1,120], mpg:[1,150], remaining:[0,100], reserve:[0,100], temperature:[-100,140], wind:[-100,100], crosswind:[0,100], grade:[-30,30], mass:[500,5000], cda:[0.1,3], rolling:[0.001,0.05], efficiency:[1,100], overhead:[0.01,100], pressure:[50000,110000], fuelEnergy:[25,40] };
    for (const [key, [min,max]] of Object.entries(limits)) {
      if (!Number.isFinite(x[key]) || x[key] < min || x[key] > max) throw new Error(`${key}: enter a number from ${min} to ${max}.`);
    }
    if (x.reserve > x.remaining) throw new Error('Reserve cannot exceed fuel remaining.');
    const v=x.speed*0.44704, u=(x.speed+x.wind)*0.44704, w=x.crosswind*0.44704;
    const rho=x.pressure/(287.05*((x.temperature-32)*5/9+273.15));
    const angle=Math.atan(x.grade/100);
    const air=0.5*rho*x.cda*u*Math.sqrt(u*u+w*w);
    const roll=x.mass*9.80665*x.rolling*Math.cos(angle);
    const slope=x.mass*9.80665*Math.sin(angle);
    const wheel=(air+roll+slope)*v/1000;
    const fuelPower=x.overhead+Math.max(wheel,0)/(x.efficiency/100);
    const gallonsPerMile=fuelPower/v*1609.344/3600/x.fuelEnergy;
    const budget=x.remaining-x.reserve;
    return {budget, baseline:budget*x.mpg, physics:budget/gallonsPerMile, gallonsPerMile, modelMpg:1/gallonsPerMile, rho, air, roll, slope, wheel, fuelPower};
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { calculate };
  else root.RangeModel = { calculate };
})(typeof globalThis !== 'undefined' ? globalThis : this);
