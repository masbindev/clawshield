import{existsSync,accessSync,constants}from'fs';import{join}from'path';import{homedir}from'os';import{readFile}from'fs/promises';
const SD=[{p:'.ssh',l:'~/.ssh'},{p:'.gnupg',l:'~/.gnupg'},{p:'.aws',l:'~/.aws'},{p:'.kube',l:'~/.kube'},{p:'.docker',l:'~/.docker'}];
export default async function(basePath){
  const r={id:'sensitive-dirs',name:'Sensitive Directory Access',description:'Agent access to sensitive dirs',severity:'warning',status:'pass',message:'',fix:''};
  const h=homedir(),acc=[];
  for(const d of SD){const fp=join(h,d.p);if(existsSync(fp)){try{accessSync(fp,constants.R_OK);acc.push(d.l);}catch{}}}
  for(const f of['/etc/shadow','/etc/sudoers'])if(existsSync(f)){try{accessSync(f,constants.R_OK);acc.push(f);}catch{}}
  let excl=false;
  for(const cf of['gateway.yaml','gateway.yml','config.yaml','config.yml']){const fp=join(basePath,cf);if(!existsSync(fp))continue;try{if(/exclud|deny.*path|blocked.*dir/i.test(await readFile(fp,'utf8'))){excl=true;break;}}catch{}}
  if(acc.length&&!excl){r.status='fail';r.message=`Accessible: ${acc.join(', ')}`;r.fix='Add directory exclusions. Run clawshield fix.';}
  else if(acc.length)r.message='Sensitive dirs exist but exclusions configured';
  else r.message='No accessible sensitive dirs';
  return r;
}
