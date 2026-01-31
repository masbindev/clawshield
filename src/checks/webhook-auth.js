import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
const CF=['gateway.yaml','gateway.yml','config.yaml','config.yml','config.json'];
export default async function(basePath){
  const r={id:'webhook-auth',name:'Webhook Authentication',description:'Webhooks authenticated',severity:'warning',status:'pass',message:'',fix:''};
  let fw=false,ha=false;
  for(const f of CF){const p=join(basePath,f);if(!existsSync(p))continue;try{const c=await readFile(p,'utf8');if(/webhook/i.test(c)){fw=true;if(/webhook.*auth|webhook.*secret|webhook.*token|webhook.*hmac|verify.*signature/i.test(c))ha=true;}}catch{}}
  if(!fw){r.status='info';r.message='No webhooks detected';}
  else if(!ha){r.status='fail';r.message='Webhooks without authentication';r.fix='Add webhook secret/HMAC verification.';}
  else r.message='Webhook auth configured';
  return r;
}
