import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
const PATS=[/sk-[a-zA-Z0-9]{20,}/,/ANTHROPIC_API_KEY\s*[:=]\s*\S+/,/OPENAI_API_KEY\s*[:=]\s*\S+/,/api[_-]?key\s*[:=]\s*['"]?[a-zA-Z0-9]{16,}/i,/secret\s*[:=]\s*['"]?[a-zA-Z0-9]{16,}/i,/token\s*[:=]\s*['"]?[a-zA-Z0-9]{16,}/i,/password\s*[:=]\s*['"]?[^\s'"]{8,}/i,/TELEGRAM_BOT_TOKEN\s*[:=]\s*\S+/,/DISCORD_TOKEN\s*[:=]\s*\S+/,/ghp_[a-zA-Z0-9]{36}/,/xoxb-[a-zA-Z0-9-]+/];
const SF=['config.yaml','config.yml','config.json','gateway.yaml','gateway.yml','gateway.json','settings.yaml','settings.yml','docker-compose.yml','docker-compose.yaml'];
export default async function(basePath){
  const r={id:'api-keys',name:'API Keys Exposure',description:'Plaintext keys in config',severity:'critical',status:'pass',message:'',fix:''};
  const exp=[];
  for(const f of SF){const p=join(basePath,f);if(!existsSync(p))continue;try{const c=await readFile(p,'utf8');for(const pat of PATS)if(pat.test(c)){exp.push(f);break;}}catch{}}
  if(exp.length){r.status='fail';r.message=`Plaintext keys in: ${exp.join(', ')}`;r.fix='Move to .env with chmod 600.';}
  else r.message='No plaintext API keys detected';
  return r;
}
