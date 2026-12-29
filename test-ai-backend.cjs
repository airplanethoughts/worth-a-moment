const assert=require('node:assert/strict'),{execFileSync}=require('node:child_process');
(async()=>{execFileSync(process.execPath,['backend/build.cjs','--api-only']);const {handle}=await import('./.backend-build/server/index.js');const A=globalThis.WamAIContext,packet=A.packet({request:'Synthetic ideas',minutes:30,effort:2,money:0,selections:[]});let calls=0,count=0;const env={OPENAI_API_KEY:'synthetic-key',OPENAI_MODEL:'gpt-6-luna',WAM_AI_ACCESS_CODE:'synthetic-access',WAM_AI_DAILY_LIMIT:'2',DB: {
 prepare(sql) {
  assert(sql.includes('WHERE requests < ?'));
  return {
   bind(day, limit) {
    return { async first() { return count < limit ? {requests: ++count} : null; } };
   }
  };
 }
},TEST_FETCH:async(url,options)=>{calls++;assert.equal(url,'https://api.openai.com/v1/responses');const x=JSON.parse(options.body);assert.equal(x.store,false);assert.equal(x.reasoning.effort,'low');assert.equal(x.max_output_tokens,3500);assert.equal(x.model,'gpt-6-luna');assert.equal(x.text.format.strict,true);assert.equal(x.input,JSON.stringify(packet));assert(!options.body.includes('synthetic-access'));return new Response(JSON.stringify({status:'completed',output:[{content:[{type:'output_text',text:JSON.stringify({ideas:[{title:'Draw a tiny map',format:'making',new_angle:'Translate a familiar place into a drawing.',context_links:[],kind:'self_directed',category:'creative',minutes:10,effort:1,money:0,source_ids:[],why_it_may_fit:'A low-commitment experiment.',assumptions:'Use existing materials.'}]})}]}]}));}};
const req=(origin='https://airplanethoughts.github.io',auth='synthetic-access',body=JSON.stringify(packet))=>new Request('https://wam.example/api/ideas',{method:'POST',headers:{Origin:origin,Authorization:'Bearer '+auth,'Content-Type':'application/json'},body});
assert.equal((await handle(req('https://attacker.example'),env)).status,403);assert.equal((await handle(req(undefined,'wrong'),env)).status,401);assert.equal(calls,0);assert.equal((await handle(req(),{...env,OPENAI_API_KEY:''})).status,503);assert.equal((await handle(req(undefined,undefined,'x'.repeat(25000)),env)).status,400);assert.equal(calls,0);
let r=await handle(req(),env);assert.equal(r.status,200);assert.equal(r.headers.get('Cache-Control'),'no-store');assert.equal(r.headers.get('Access-Control-Allow-Origin'),'https://airplanethoughts.github.io');assert.equal((await r.json()).ideas.length,1);assert.equal(calls,1);assert.equal((await handle(req(),env)).status,200);assert.equal((await handle(req(),env)).status,429);assert.equal(calls,2);
const health=await handle(new Request('https://wam.example/api/ai-status',{headers:{Origin:'https://airplanethoughts.github.io'}}),env);const summary=await health.text();assert(!summary.includes('synthetic-key'));assert(!summary.includes('synthetic-access'));
count=0;env.TEST_FETCH=async()=>new Response(JSON.stringify({status:'incomplete',output:[]}));assert.equal((await handle(req(),env)).status,502);
// Invite codes must isolate tester usage while sharing the global ceiling.
const {createHash}=require('node:crypto'),token='wam-beta-'+ 'a'.repeat(43),usage=new Map();
env.WAM_AI_INVITES=JSON.stringify([{id:'test1',hash:createHash('sha256').update(token).digest('hex'),dailyLimit:1,expiresAt:new Date(Date.now()+86400000).toISOString()}]);
env.DB={prepare(sql){return {bind(key,limit){return {async first(){const n=usage.get(key)||0;if(n>=limit)return null;usage.set(key,n+1);return {requests:n+1};},async run(){usage.set(key,Math.max(0,(usage.get(key)||0)-1));}};}};}};
const accessReq=auth=>new Request('https://wam.example/api/ai-access',{headers:{Authorization:'Bearer '+auth}});
let verified=await handle(accessReq(token),env);assert.equal(verified.status,200);let info=await verified.json();assert.equal(info.role,'tester');assert.equal(info.dailyRequestLimit,1);assert(!JSON.stringify(info).includes(token));assert.equal(usage.size,0);
assert.equal((await handle(req(undefined,token,'{}'),env)).status,400);assert.equal(usage.size,0);
// Provider failures still consume a slot, but only for that invite.
assert.equal((await handle(req(undefined,token),env)).status,502);assert.equal((await handle(req(undefined,token),env)).status,429);
assert.equal((await handle(req(),env)).status,502);
usage.clear();usage.set(new Date().toISOString().slice(0,10),2);assert.equal((await handle(req(undefined,token),env)).status,429);assert.equal(usage.get('tester/test1/'+new Date().toISOString().slice(0,10)),0);
const invite=JSON.parse(env.WAM_AI_INVITES);invite[0].expiresAt='2020-01-01';env.WAM_AI_INVITES=JSON.stringify(invite);assert.equal((await handle(accessReq(token),env)).status,401);env.WAM_AI_INVITES='{broken';assert.equal((await handle(accessReq(token),env)).status,401);assert.equal((await handle(accessReq('wrong'),env)).status,401);
console.log('AI backend passed: strict origins, authentication, fail-closed setup, durable quota reservation, bounded input, no upstream calls before validation, structured output, refusal/incomplete handling and no secret disclosure.');})().catch(e=>{console.error(e.message);process.exitCode=1;});
