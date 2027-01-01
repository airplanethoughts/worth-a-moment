const assert=require('node:assert/strict'),fs=require('node:fs'),Q=require('./dist/quick-decision-core.js'),E=require('./dist/recommendation-core.js'),D=require('./dist/public-discovery.js');
const now=Date.parse('2027-01-01T12:00:00Z'),start=now+60000,params={now,start,end:start+120*60000,effortLimit:5,spendLimit:0};
// Five, eight and forty-eight hours must remain distinct; swapping choices stays symmetric.
const input={task:'Day trip',alt:'Stay home',priority:'balanced',a:{duration:300,money:0,effort:2,reward:10},b:{duration:0,money:0,effort:2,reward:5}};
const scores=[300,480,2880].map(duration=>Q.calculate({...input,a:{...input.a,duration}}).result.score);
assert(scores[0]>scores[1]&&scores[1]>scores[2]);assert.equal(new Set(scores.map(Math.round)).size,3);
for(const duration of [0,15,60,300,2880,100000]){const x={...input,a:{...input.a,duration}},a=Q.calculate(x).result,b=Q.calculate({...x,a:x.b,b:x.a}).result;assert(Math.abs(a.score+b.score-100)<1e-9);assert(!a.parts.find(p=>p.key==='time').capped);}
// Larger windows make substantial feasible options available and competitive, not mandatory.
for(const effortLimit of [4,5]){const r=E.recommend({...params,effortLimit});assert(r.recommendation.minutes>=60);assert(r.ranked.some(a=>a.minutes===30));assert(r.ranked.some(a=>a.minutes===60));assert(r.ranked.some(a=>a.minutes===90));assert(r.ranked.every(a=>a.end<=params.end&&a.effort<=effortLimit));}
const short=E.recommend({...params,end:start+15*60000,effortLimit:1});assert(short.recommendation);assert(short.ranked.every(a=>a.minutes<=15&&a.effort<=1));
const blocked=E.recommend({...params,events:[{busy:true,start,end:params.end}]});assert.equal(blocked.recommendation,null);
const listing=D.normalize({id:'lecture',title:'A real source lecture',city_slug:'tampere',city:'Tampere',start:'2027-01-02T12:00:00Z',end:'2027-01-02T13:00:00Z',source_url:'https://example.org/lecture',is_free:true},{citySlug:'tampere',now});
assert(listing);const discovery=E.recommend({...params,opportunities:[D.candidate(listing)]});assert.equal(discovery.recommendation.source,'discovery');assert.equal(discovery.recommendation.minutes,10);assert.equal(discovery.recommendation.listing.url,'https://example.org/lecture');
// The saved JSON, archive text and evidence agree after reload; positive/negative feedback transfers cautiously.
const original=Q.record({...input,task:'Draw a comic',a:{...input.a,duration:30}},Q.calculate(input),'test-completed',new Date(now-86400000).toISOString());
for(const [reward,worth,direction]of [[10,'yes','positive'],[0,'no','negative'],[5,'mixed','neutral']]){const record=Q.outcome(original,{choice:'do',reward,worth,duration:45,effort:3},new Date(now-3600000).toISOString()),restored=JSON.parse(JSON.stringify(record)),summary=Q.outcomeSummary(restored);assert(summary.includes('Reward '+reward+'/10'));assert(summary.includes('45 min'));assert(!summary.includes('Waiting'));
 const r=E.recommend({...params,records:[restored]}),c=r.ranked.find(a=>a.category==='creative'&&a.title!=='Draw a comic');assert(c);assert(c.evidence.examples.some(e=>e.title==='Draw a comic'&&e.direction===direction&&!e.exact));assert.equal(r.observations,1);assert(r.recommendation.minutes>=30,'one check-in must not restore an automatic preference for tiny activities');
}
assert.equal(Q.outcomeSummary(original),'Waiting to see how it felt');assert(Q.outcomeSummary({...original,recommendation:{version:3},quickDecision:undefined,outcomeChoice:'alt'}).includes('not rated'));
const mismatch={...original,outcomeChoice:'alt',feelingOutcomes:{choice:'do',now:{value:10,timingConfirmed:true}}};assert(!Q.outcomeSummary(mismatch).includes('Reward'));
const ui=fs.readFileSync('dist/activity-suggestions.js','utf8');assert(ui.includes("add(controls,'div');add(discovery,'label','Your city"));assert(ui.includes('chosen.evidence.examples'));assert(!ui.includes('Discover public events'));assert(fs.readFileSync('dist/app.js','utf8').includes('QuickDecisionCore?.outcomeSummary'));
console.log('Adam feedback regressions passed: distinct long-trip scores, symmetry, 30/60/90-minute options, effort/conflict limits, visible sourced discovery, named positive/negative/neutral evidence, and saved archive summaries. Scores:',scores.map(n=>n.toFixed(2)).join(', '));
