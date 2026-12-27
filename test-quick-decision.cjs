const assert=require('node:assert/strict'),C=require('./dist/quick-decision-core.js');
const x={task:'Go to class',alt:'Watch recording',priority:'balanced',a:{duration:60,money:0,effort:3,reward:7.5},b:{duration:45,money:0,effort:2,reward:5}};
assert.equal(C.parse('Go to class for 2 hours or rest').input.a.duration,120);
assert.equal(C.parse('Buy shoes for $25').input.a.money,25);
assert.throws(()=>C.calculate({...x,a:{...x.a,reward:''}}),/reward/);
assert.equal(C.parse('Rest or study for 2 hours').input.a.duration,undefined);assert.equal(C.parse('Rest or study for 2 hours').input.b.duration,120);assert.equal(C.calculate({...x,budget:0,a:{...x.a,money:10}}).violations.length,1);assert.equal(C.calculate({...x,boundary:true}).violations.length,1);const s=C.calculate(x,[]);assert.ok(s.result.score>0&&s.result.score<100);assert.equal(s.changes.some(c=>c.applied),false);
const swapped={...x,task:x.alt,alt:x.task,a:x.b,b:x.a};assert.ok(Math.abs(s.result.score+C.calculate(swapped).result.score-100)<1e-9);
const first=C.record(x,s,'first','2026-01-01T10:00:00Z');assert.throws(()=>C.outcome(first,{choice:'do',reward:''},'2026-01-01T11:00:00Z'));
assert.throws(()=>C.outcome(first,{choice:'do',reward:5,duration:-1},'2026-01-01T11:00:00Z'));
const actual=C.outcome(first,{choice:'alt',reward:5,duration:40,effort:2},'2026-01-01T11:00:00Z');assert.equal(actual.resourceOutcomes.choice,'alt');assert.equal(actual.feelingOutcomes.now.value,5);assert.equal(actual.resourceOutcomes.duration.value,40);
const recalled=C.parse('Go to class',[first]);assert.equal(recalled.reused,'first');assert.equal(recalled.input.b.duration,45);recalled.input.a.duration=900;assert.equal(first.quickDecision.original.a.duration,60);
const rows=[];for(let i=0;i<14;i++){const date=new Date(Date.UTC(2026,0,i+1,10)).toISOString(),r=C.record(x,s,'r'+i,date);rows.push(C.outcome(r,{choice:'do',reward:10,duration:120,effort:4},new Date(Date.UTC(2026,0,i+1,12)).toISOString()));}
const learned=C.calculate(x,rows,Date.UTC(2026,2,1));assert.ok(learned.changes.some(c=>c.applied));assert.ok(learned.adjusted.a.duration>60);assert.equal(learned.adjusted.b.duration,45);assert.equal(learned.adjusted.b.reward,5);
const unrelated=C.calculate({...x,task:'Dinner'},rows,Date.UTC(2026,2,1));assert.equal(unrelated.changes.some(c=>c.applied),false);
const future=C.calculate(x,rows,Date.UTC(2025,0,1));assert.equal(future.changes.some(c=>c.applied),false);
const legacy=C.parse('Go to class',[{id:'legacy',date:'2026-01-01',task:'Go to class',alt:'Rest',minutes:60,recovery:10,energy:3,money:5,altMinutes:0,altEffort:1}]);assert.equal(legacy.input.a.duration,70);assert.equal(legacy.input.a.reward,undefined);const backup=require('./dist/decision-backups.js');assert.deepEqual(backup.validateBackup({app:'worth-a-moment',version:1,reflections:[actual]})[0].quickDecision,actual.quickDecision);
console.log('Quick decision: parsing, missing values, symmetry, persistence, observed-only learning, chronological gates and backups passed.');
