const {chromium}=require('playwright');const fs=require('fs');
const src=fs.readFileSync('t.js','utf8');eval(src.slice(src.indexOf('const ms='),src.indexOf('(async')).replace('const ms=','globalThis.ms=').replace('function state','globalThis.state=function'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});let posted=null,errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://fonts.googleapis.com/**',r=>r.abort());
await p.route('https://cecfxssvnilpffismajp.supabase.co/**',r=>{const fn=r.request().url().split('/').pop();const s=state('kid');s.settings.name='Quinn';s.milestones.forEach(m=>m.seen=true);r.fulfill({status:200,contentType:'application/json',body:fn==='get_state'?JSON.stringify(s):''})});
await p.route('http://localhost:8765/',r=>{if(r.request().method()==='POST'){posted=r.request().postData();return r.fulfill({status:200,body:'ok'})}r.continue()});
await p.goto('http://localhost:8765/index.html?k=t');await p.waitForTimeout(800);
await p.click('[data-spot="crutch"]');await p.waitForTimeout(200);await p.click('[data-claim="crutch"]');await p.waitForTimeout(800);
console.log('errors:',errs);console.log('alert body:',posted?decodeURIComponent(posted.replace(/\+/g,' ')):'NOT SENT');await b.close()})();
