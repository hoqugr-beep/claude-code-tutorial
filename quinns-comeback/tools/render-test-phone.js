const {chromium}=require('playwright');const fs=require('fs');
const src=fs.readFileSync('t.js','utf8');const st=src.slice(src.indexOf('const ms='),src.indexOf('(async'));eval(st.replace('const ms=','globalThis.ms=').replace('function state','globalThis.state=function'));
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:390,height:844}});
await p.route('https://fonts.googleapis.com/**',r=>r.abort());
await p.route('https://cecfxssvnilpffismajp.supabase.co/**',r=>{const fn=r.request().url().split('/').pop();const s=state('kid');s.milestones.forEach(m=>m.seen=true);r.fulfill({status:200,contentType:'application/json',body:fn==='get_state'?JSON.stringify(s):''})});
await p.goto('file://'+process.argv[2]+'#k=t');await p.waitForTimeout(1000);await p.screenshot({path:'phone.png'});
await p.click('[data-spot="umass"]');await p.waitForTimeout(300);await p.screenshot({path:'sheet.png'});await b.close()})();
