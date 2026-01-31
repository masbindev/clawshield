import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';import{execSync}from'child_process';
const CF=['gateway.yaml','gateway.yml','gateway.json','config.yaml','config.yml','.env'];
export default async function(basePath){
  const r={id:'gateway-binding',name:'Gateway Binding',description:'Gateway bound to localhost only',severity:'critical',status:'pass',message:'',fix:''};
  for(const f of CF){const p=join(basePath,f);if(!existsSync(p))continue;try{const c=await readFile(p,'utf8');if(/0\.0\.0\.0/.test(c)){r.status='fail';r.message=`Gateway bound to 0.0.0.0 in ${f}`;r.fix='Change to 127.0.0.1. Run clawshield fix.';return r;}}catch{}}
  try{const ss=execSync('ss -tlnp 2>/dev/null||netstat -tlnp 2>/dev/null',{encoding:'utf8',timeout:5000});for(const l of ss.split('\n'))if(/0\.0\.0\.0.*(node|gateway|openclaw|clawdbot)/i.test(l)){r.status='fail';r.message='Gateway listening on 0.0.0.0';r.fix='Rebind to 127.0.0.1.';return r;}}catch{}
  r.message='Gateway not detected on 0.0.0.0';return r;
}
