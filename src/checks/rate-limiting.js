import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
const CF=['gateway.yaml','gateway.yml','config.yaml','config.yml','config.json','.env'];
export default async function(basePath){
  const r={id:'rate-limiting',name:'Rate Limiting',description:'Rate limiting configured',severity:'warning',status:'pass',message:'',fix:''};
  let found=false,has=false;
  for(const f of CF){const p=join(basePath,f);if(!existsSync(p))continue;found=true;try{if(/rate.?limit|throttl|max.?requests|burst.?limit/i.test(await readFile(p,'utf8'))){has=true;break;}}catch{}}
  if(!found){r.status='info';r.message='No config files found';}
  else if(!has){r.status='fail';r.message='No rate limiting detected';r.fix='Add rate_limit to config or use reverse proxy.';}
  else r.message='Rate limiting configured';
  return r;
}
