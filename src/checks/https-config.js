import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
const CF=['gateway.yaml','gateway.yml','gateway.json','config.yaml','config.yml','.env'];
export default async function(basePath){
  const r={id:'https-config',name:'HTTPS/TLS',description:'HTTPS configured',severity:'warning',status:'pass',message:'',fix:''};
  let found=false,https=false;
  for(const f of CF){const p=join(basePath,f);if(!existsSync(p))continue;found=true;try{if(/https|tls|ssl|cert/i.test(await readFile(p,'utf8'))){https=true;break;}}catch{}}
  for(const c of['cert.pem','key.pem','fullchain.pem','server.crt'])if(existsSync(join(basePath,c))){https=true;break;}
  if(!found){r.status='info';r.message='No config files found';}
  else if(!https){r.status='fail';r.message='HTTPS not configured';r.fix="Use reverse proxy with Let's Encrypt.";}
  else r.message='HTTPS/TLS detected';
  return r;
}
