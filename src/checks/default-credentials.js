import{readFile}from'fs/promises';import{existsSync}from'fs';import{join}from'path';
const DC=['changeme','password','admin','default','test123','letmein','123456','YOUR_API_KEY_HERE','REPLACE_ME','your-token-here','sk-xxxxxxxx','INSERT_KEY','TODO','FIXME','placeholder'];
const CF=['.env','config.yaml','config.yml','config.json','gateway.yaml','gateway.yml','gateway.json'];
export default async function(basePath){
  const r={id:'default-credentials',name:'Default Credentials',description:'Default/placeholder creds',severity:'critical',status:'pass',message:'',fix:''};
  const found=[];
  for(const f of CF){const p=join(basePath,f);if(!existsSync(p))continue;try{const c=(await readFile(p,'utf8')).toLowerCase();for(const d of DC)if(c.includes(d.toLowerCase())){found.push(f);break;}}catch{}}
  if(found.length){r.status='fail';r.message=`Defaults in: ${found.join(', ')}`;r.fix='Replace with real values.';}
  else r.message='No default credentials detected';
  return r;
}
