const {chromium}=require('playwright');const fs=require('fs');
const src=fs.readFileSync('t.js','utf8');eval(src.slice(src.indexOf('const ms='),src.indexOf('(async')).replace('const ms=','globalThis.ms=').replace('function state','globalThis.state=function'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});const errs=[],calls=[];p.on('pageerror',e=>errs.push(e.message));
await p.route('https://fonts.googleapis.com/**',r=>r.abort());
await p.route('https://cecfxssvnilpffismajp.supabase.co/**',r=>{const fn=r.request().url().split('/').pop();if(fn!=='get_state')calls.push(fn);const s=state('parent');s.settings.name='Quinn';s.milestones.forEach(m=>{m.seen=true;m.paid_at=null;m.paid_seen=false;if(m.id==='crutch'){m.status='claimed';m.claimed_at=new Date().toISOString()}});r.fulfill({status:200,contentType:'application/json',body:fn==='get_state'?JSON.stringify(s):''})});
await p.goto('file:///home/user/claude-code-tutorial/acl-app/index.html?k=t');await p.waitForTimeout(800);
const upNext=await p.$$eval('#next [data-unclaim]',e=>e.length);await p.click('[data-spot="crutch"]');await p.waitForTimeout(200);
const sheet=await p.$$eval('#sheet [data-unclaim]',e=>e.map(x=>x.textContent));await p.click('#sheet [data-unclaim]');await p.waitForTimeout(400);
console.log('Not yet in Up next:',upNext,'| in sheet:',sheet,'| calls:',calls,'| sheet closed:',await p.$eval('#scrim',e=>e.hidden),'| errors:',errs);await b.close()})();
