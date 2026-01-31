import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
export default async function(basePath){
  const r={id:'sandbox-isolation',name:'Sandbox Isolation',description:'Container isolation',severity:'warning',status:'pass',message:'',fix:''};
  let dock=false,compose=false,cfg=false;
  if(existsSync('/.dockerenv')||existsSync('/run/.containerenv'))dock=true;
  try{if(/docker|containerd|kubepods/i.test(await readFile('/proc/1/cgroup','utf8')))dock=true;}catch{}
  for(const f of['docker-compose.yml','docker-compose.yaml','Dockerfile'])if(existsSync(join(basePath,f))){compose=true;break;}
  for(const f of['gateway.yaml','gateway.yml','config.yaml','config.yml']){const p=join(basePath,f);if(!existsSync(p))continue;try{if(/sandbox|docker|container|isolat/i.test(await readFile(p,'utf8'))){cfg=true;break;}}catch{}}
  if(dock||cfg)r.message=dock?'Running in container':'Sandbox configured';
  else if(compose){r.status='info';r.message='Docker Compose found but not in container';}
  else{r.status='fail';r.message='No isolation — runs on host';r.fix='Use Docker container.';}
  return r;
}
