import{existsSync,statSync}from'fs';import{join}from'path';
const SF=['.env','config.yaml','config.yml','config.json','gateway.yaml','gateway.yml','gateway.json','settings.yaml','credentials.json','secrets.yaml'];
export default async function(basePath){
  const r={id:'file-permissions',name:'File Permissions',description:'Config files world-readable',severity:'warning',status:'pass',message:'',fix:''};
  const open=[];
  for(const f of SF){const p=join(basePath,f);if(!existsSync(p))continue;try{const m=statSync(p).mode&0o777;if(m&0o004)open.push(`${f} (${m.toString(8)})`);}catch{}}
  if(open.length){r.status='fail';r.message=`World-readable: ${open.join(', ')}`;r.fix='chmod 600 on config files.';}
  else r.message='Permissions look correct';
  return r;
}
