const assert=require('node:assert/strict');
const {calc,examples}=require('./model.js');
const base={jobs:1000,completionPct:100,steps:2,inputTokens:1000,outputTokens:500,inputRate:1,outputRate:4,extraCallsPct:0,humanPct:10,humanMinutes:6,humanHourly:30,otherPerJob:0.1,fixedMonthly:100,pricePerCompleted:1,peakPerMinute:10,p95Seconds:30,headroomPct:20};
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-9,`${a} != ${b}`);
const x=calc(base);
near(x.modelCostPerJob,.006);near(x.humanCostPerJob,.3);near(x.variablePerJob,.406);near(x.totalMonthly,506);near(x.revenue,1000);near(x.contributionMonthly,494);near(x.averageCostPerCompleted,.506);near(x.marginPct,49.4);assert.equal(x.breakEvenStarts,169);assert.equal(x.concurrency,6);
assert.equal(calc({...base,completionPct:0}).averageCostPerCompleted,null);
assert.equal(calc({...base,pricePerCompleted:0}).breakEvenStarts,null);
assert.equal(calc({...base,jobs:0}).totalMonthly,100);
assert.throws(()=>calc({...base,humanPct:101}));
assert.throws(()=>calc({...base,inputRate:Infinity}));
assert.throws(()=>calc({...base,steps:0}));
assert.throws(()=>calc({...base,jobs:-1}));
near(calc({...base,extraCallsPct:100}).modelCostPerJob,.012);
for (const [name,scenario] of Object.entries(examples)) {
  const r=calc(scenario);assert.ok(r.totalMonthly>0&&r.completed<=scenario.jobs&&r.concurrency>=0);console.log(name,JSON.stringify({cost:r.totalMonthly,completed:r.completed,contribution:r.contributionMonthly,concurrency:r.concurrency}));
}
console.log('PASS: 21 arithmetic, boundary and scenario assertions');
