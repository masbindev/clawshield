import{runAllChecks}from'../src/scanner.js';import{formatReport,formatJSON}from'../src/reporter.js';import{strict as assert}from'assert';import{mkdtempSync,writeFileSync,rmSync}from'fs';import{join}from'path';import{tmpdir}from'os';
let p=0,f=0;async function t(n,fn){try{await fn();console.log(`  ✅ ${n}`);p++;}catch(e){console.log(`  ❌ ${n}: ${e.message}`);f++;}}
console.log('\n🧪 ClawShield Tests\n');
await t('structure',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{const r=await runAllChecks(d);assert.ok(r.timestamp);assert.equal(r.checks.length,10);}finally{rmSync(d,{recursive:true});}});
await t('gateway 0.0.0.0',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{writeFileSync(join(d,'gateway.yaml'),'host: 0.0.0.0\n');assert.equal((await runAllChecks(d)).checks.find(c=>c.id==='gateway-binding').status,'fail');}finally{rmSync(d,{recursive:true});}});
await t('api keys',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{writeFileSync(join(d,'config.yaml'),'ANTHROPIC_API_KEY: sk-ant-abc123def456ghi789jkl012mno345pqr678');assert.equal((await runAllChecks(d)).checks.find(c=>c.id==='api-keys').status,'fail');}finally{rmSync(d,{recursive:true});}});
await t('default creds',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{writeFileSync(join(d,'config.yaml'),'password: changeme\n');assert.equal((await runAllChecks(d)).checks.find(c=>c.id==='default-credentials').status,'fail');}finally{rmSync(d,{recursive:true});}});
await t('json',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{JSON.parse(formatJSON(await runAllChecks(d)));}finally{rmSync(d,{recursive:true});}});
await t('report',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{assert.ok(formatReport(await runAllChecks(d)).includes('ClawShield'));}finally{rmSync(d,{recursive:true});}});
await t('score',async()=>{const d=mkdtempSync(join(tmpdir(),'cs-'));try{const r=await runAllChecks(d);assert.ok(r.score>=0&&r.score<=100);}finally{rmSync(d,{recursive:true});}});
console.log(`\n  ${p} passed, ${f} failed\n`);process.exit(f>0?1:0);
