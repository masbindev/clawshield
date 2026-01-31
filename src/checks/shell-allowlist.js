import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
const CF=['gateway.yaml','gateway.yml','config.yaml','config.yml','config.json','.env'];
export default async function(basePath){
  const r={id:'shell-allowlist',name:'Shell Command Allowlist',description:'Shell restricted',severity:'critical',status:'pass',message:'',fix:''};
  let found=false,has=false;
  for(const f of CF){const p=join(basePath,f);if(!existsSync(p))continue;found=true;try{const c=await readFile(p,'utf8');if(/allowlist|whitelist|blocklist|allowed_commands|denied_commands|shell.*restrict|exec.*policy/i.test(c)){has=true;break;}if(/security.*mode|exec.*security/i.test(c)&&/deny|allowlist|restrict/i.test(c)){has=true;break;}}catch{}}
  if(!found){r.status='info';r.message='No config files found';}
  else if(!has){r.status='fail';r.message='No shell command restrictions — agent can run anything';r.fix='Configure allowlist. Run clawshield fix.';}
  else r.message='Shell restrictions detected';
  return r;
}
