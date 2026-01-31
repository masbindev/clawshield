#!/usr/bin/env node
import{createRequire}from'module';import{Command}from'commander';import{runAllChecks}from'../src/scanner.js';import{formatReport,formatJSON}from'../src/reporter.js';import{runFixes}from'../src/fixer.js';
const require=createRequire(import.meta.url);const pkg=require('../package.json');const p=new Command();p.name('clawshield').description('Security scanner for OpenClaw/Clawdbot').version(pkg.version);
p.command('scan').description('Scan installation').option('--json','JSON output').option('--path <dir>','Path',process.cwd()).action(async o=>{const r=await runAllChecks(o.path);console.log(o.json?formatJSON(r):formatReport(r));process.exit(r.checks.some(c=>c.severity==='critical'&&c.status==='fail')?1:0);});
p.command('fix').description('Auto-fix issues').option('--yes','Skip confirm').option('--path <dir>','Path',process.cwd()).action(async o=>{await runFixes(o.path,o.yes);});
p.parse();
