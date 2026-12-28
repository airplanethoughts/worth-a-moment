import '../dist/ai-context-core.js';
import {generate} from './model-gateway.mjs';
const A=globalThis.WamAIContext;
const packet=A.packet({request:'Synthetic test: propose varied low-stakes activities for a fictional person who likes reading and wants a new creative experience.',minutes:25,effort:2,money:0,selections:[]});
try{const raw=await generate(packet,{key:process.env.OPENAI_API_KEY,model:'gpt-6-luna'});const result=A.ideas(raw,packet);console.log(JSON.stringify({status:'ok',model:'gpt-6-luna',validIdeas:result.length,example:result[0].title}));}catch(e){console.log(JSON.stringify({status:'failed',message:e.message}));process.exitCode=1;}
