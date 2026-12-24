(function(root){
  'use strict';
  const keys=['jobs','completionPct','steps','inputTokens','outputTokens','inputRate','outputRate','extraCallsPct','humanPct','humanMinutes','humanHourly','otherPerJob','fixedMonthly','pricePerCompleted','peakPerMinute','p95Seconds','headroomPct'];
  function calc(x) {
    for (const k of keys) {
      if (typeof x[k] !== 'number' || !Number.isFinite(x[k]) || x[k]<0) throw new Error('Enter a finite non-negative value for '+k);
    }
    for(const k of ['completionPct','humanPct'])if(x[k]>100)throw new Error(k+' must be 0 to 100 percent');
    if(x.p95Seconds<=0 || x.steps<=0)throw new Error('Steps and service time must be greater than zero');
    const modelCostPerJob=x.steps*(1+x.extraCallsPct/100)*(x.inputTokens*x.inputRate+x.outputTokens*x.outputRate)/1e6;
    const humanCostPerJob=x.humanPct/100*x.humanMinutes/60*x.humanHourly;
    const variablePerJob=modelCostPerJob+humanCostPerJob+x.otherPerJob;
    const completed=x.jobs*x.completionPct/100;
    const variableMonthly=variablePerJob*x.jobs;
    const totalMonthly=variableMonthly+x.fixedMonthly;
    const revenue=completed*x.pricePerCompleted;
    const contributionPerStarted=x.completionPct/100*x.pricePerCompleted-variablePerJob;
    const contributionMonthly=revenue-totalMonthly;
    const averageCostPerCompleted=completed>0?totalMonthly/completed:null;
    const marginPct=revenue>0?100*contributionMonthly/revenue:null;
    const breakEvenStarts=contributionPerStarted>0?Math.ceil(x.fixedMonthly/contributionPerStarted):null;
    const concurrency=Math.ceil(x.peakPerMinute*x.p95Seconds/60*(1+x.headroomPct/100));
    return {completed,modelCostPerJob,humanCostPerJob,variablePerJob,variableMonthly,totalMonthly,revenue,contributionMonthly,averageCostPerCompleted,marginPct,contributionPerStarted,breakEvenStarts,concurrency};
  }
  const examples={
    'Document intake':{jobs:3000,completionPct:94,steps:3,inputTokens:2200,outputTokens:400,inputRate:2,outputRate:8,extraCallsPct:10,humanPct:20,humanMinutes:5,humanHourly:36,otherPerJob:.04,fixedMonthly:200,pricePerCompleted:2.25,peakPerMinute:12,p95Seconds:18,headroomPct:30},
    'Clinic appointment routing':{jobs:4500,completionPct:88,steps:2,inputTokens:750,outputTokens:150,inputRate:2,outputRate:8,extraCallsPct:15,humanPct:25,humanMinutes:3,humanHourly:28,otherPerJob:.025,fixedMonthly:150,pricePerCompleted:1.25,peakPerMinute:20,p95Seconds:12,headroomPct:50},
    'Shipment exception routing':{jobs:9000,completionPct:92,steps:4,inputTokens:3200,outputTokens:500,inputRate:2,outputRate:8,extraCallsPct:20,humanPct:10,humanMinutes:8,humanHourly:40,otherPerJob:.065,fixedMonthly:400,pricePerCompleted:3.50,peakPerMinute:30,p95Seconds:25,headroomPct:35}
  };
  const api={calc,keys,examples};
  if(typeof module==='object'&&module.exports)module.exports=api;else root.AfhqCapacity=api;
})(globalThis);
