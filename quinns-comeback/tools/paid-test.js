const {chromium}=require('playwright');const fs=require('fs');
const src=fs.readFileSync('t.js','utf8');eval(src.slice(src.indexOf('const ms='),src.indexOf('(async')).replace('const ms=','globalThis.ms=').replace('function state','globalThis.state=function'));
function mk(role){const s=state(role);s.settings.name='Quinn';s.milestones.forEach(m=>{m.seen=true;m.paid_at=null;m.paid_seen=false;m.reward=null;m.has_reward=true;
 if(m.id==='quad'){m.approved_at='2026-12-01T19:09:00Z';m.status='approved';m.reward='$10';m.paid_at='2026-12-02T15:00:00Z';m.paid_seen=role==='parent'}
 if(m.id==='ext'){m.status='approved';m.reward='$15';m.approved_at='2026-12-01T21:43:00Z'}
 if(role==='parent'&&!m.reward)m.reward='Example reward';if(m.id==='crutch'){m.status='claimed';m.claimed_at=new Date().toISOString()}});return s}
(async()=>{const b=await chromium.launch();const ctxo={viewport:{width:390,height:844},deviceScaleFactor:2};
for(const role of ['parent','kid']){const p=await b.newPage(ctxo);const errs=[],calls=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('https://fonts.googleapis.com/**',r=>r.abort());
 await p.route('https://cecfxssvnilpffismajp.supabase.co/**',r=>{const fn=r.request().url().split('/').pop();if(fn!=='get_state')calls.push(fn);r.fulfill({status:200,contentType:'application/json',body:fn==='get_state'?JSON.stringify(mk(role)):''})});
 await p.goto('file:///home/user/claude-code-tutorial/acl-app/index.html?k=t');await p.waitForTimeout(900);
 if(role==='parent'){await p.evaluate(()=>window.scrollTo(0,document.querySelector('main').offsetTop-10));await p.waitForTimeout(200);await p.screenshot({path:'pdf/pay-parent.png'});
   console.log('tally:',await p.$eval('#tally',e=>e.textContent));await p.click('[data-paid="ext"]');await p.waitForTimeout(500);console.log('calls after Mark paid:',calls)}
 else{console.log('kid modal:',await p.$eval('#sheet',e=>e.innerText.replace(/\s+/g,' ')));await p.waitForTimeout(1200);await p.screenshot({path:'pdf/pay-kid.png'});await p.click('#yay');await p.waitForTimeout(400);console.log('calls after Got it:',calls,'| tally:',await p.$eval('#tally',e=>e.textContent))}
 console.log(role,'errors:',errs);await p.close()}
await b.close()})();
