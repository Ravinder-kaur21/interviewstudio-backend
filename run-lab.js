import 'dotenv/config';
import fs from 'node:fs';
import {versions} from './prompts.js';
import {gemini} from './core.js';
if(!process.env.GEMINI_API_KEY||process.env.GEMINI_API_KEY==='your_gemini_api_key_here'){console.error('Set GEMINI_API_KEY in .env before running this experiment. No results were saved.');process.exit(1);}
const results=[];for(const v of versions){try{const output=await gemini(v.text,{json:false});results.push({version:v.version,model:process.env.GEMINI_MODEL||'gemini-2.5-flash',timestamp:new Date().toISOString(),output});console.log(`Version ${v.version}: recorded`);}catch(e){console.error(`Version ${v.version} failed: ${e.message}`);process.exitCode=1;}}
if(results.length){fs.writeFileSync(new URL('./lab-results.json',import.meta.url),JSON.stringify(results,null,2)+'\n');console.log('Saved actual responses to server/lab-results.json');}
