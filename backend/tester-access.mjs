/* Invite secrets are hashed; only opaque identifiers and UTC counters are stored. */
async function authenticate(request,env){
 const auth=request.headers.get('Authorization')||'';
 if(env.WAM_AI_ACCESS_CODE&&auth==='Bearer '+env.WAM_AI_ACCESS_CODE)return {role:'owner'};
 const token=auth.startsWith('Bearer ')?auth.slice(7):'';
 if(!/^wam-beta-[A-Za-z0-9_-]{43}$/.test(token))return null;
 let invites;try{invites=JSON.parse(env.WAM_AI_INVITES||'[]');}catch{return null;}
 if(!Array.isArray(invites)||invites.length>100)return null;
 const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),x=>x.toString(16).padStart(2,'0')).join('');
 for(const invite of invites){if(!invite||!/^[a-zA-Z0-9_-]{1,40}$/.test(invite.id)||!Number.isInteger(invite.dailyLimit)||invite.dailyLimit<1||invite.dailyLimit>5||!Number.isFinite(Date.parse(invite.expiresAt)))continue;
 if(invite.hash===digest&&Date.parse(invite.expiresAt)>Date.now())return {role:'tester',id:invite.id,dailyLimit:invite.dailyLimit,expiresAt:invite.expiresAt};}
 return null;
}
async function reserveUsage(db,key,limit){return db.prepare('INSERT INTO ai_usage (day, requests) VALUES (?, 1) ON CONFLICT(day) DO UPDATE SET requests = requests + 1 WHERE requests < ? RETURNING requests').bind(key,limit).first();}
