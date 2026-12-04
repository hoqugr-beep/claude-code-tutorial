const {chromium}=require('playwright');const fs=require('fs');
const OUT=process.argv[2],KID=process.argv[3],APP='file:///home/user/claude-code-tutorial/acl-app/index.html';
const src=fs.readFileSync('t.js','utf8');eval(src.slice(src.indexOf('const ms='),src.indexOf('(async')).replace('const ms=','globalThis.ms=').replace('function state','globalThis.state=function'));
function mock(role,f){const s=state(role);s.settings.name='Quinn';s.milestones.forEach(m=>{m.seen=true;if(m.id==='quad'||m.id==='ext'){m.status='approved'}if(m.id==='crutch'){m.status='claimed';m.claimed_at=new Date().toISOString()}if(m.id==='ext')m.status='approved';m.reward=role==='parent'?'Example reward':(m.id==='ext'?'$15':m.status==='approved'?'$10':null);m.has_reward=true});s.entries=[{id:3,at:new Date().toISOString(),day:s.today,who:'kid',pt:true,bend:105,pain:2,swell:'a little',body:'Leg raises felt way stronger today!'},{id:2,at:new Date().toISOString(),day:s.today,who:'parent',pt:false,bend:null,pain:null,swell:null,body:'So proud of you. Keep going!'}];if(f)f(s);return s}
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY||process.env.https_proxy}});
 const ctx=await b.newContext({ignoreHTTPSErrors:true,viewport:{width:390,height:844},deviceScaleFactor:2});
 await ctx.route('https://fonts.googleapis.com/**',r=>r.abort());await ctx.route('https://fonts.gstatic.com/**',r=>r.abort());
 // live kid view (read-only: nothing is clicked except opening a milestone window)
 let p=await ctx.newPage();await p.goto(APP+'?k='+KID);await p.waitForTimeout(3500);
 const hasApp=await p.$eval('#app',e=>!e.hidden);console.log('live loaded:',hasApp, await p.$eval('#title',e=>e.textContent));
 if(await p.$eval('#scrim',e=>!e.hidden)){console.log('reveal modal open on live; not clicking');}
 await p.screenshot({path:OUT+'/kid-home.png'});
 await p.evaluate(()=>window.scrollTo(0,document.querySelector('main').offsetTop-10));await p.waitForTimeout(300);await p.screenshot({path:OUT+'/kid-today.png'});
 await p.evaluate(()=>window.scrollTo(0,0));await p.click('[data-spot="crutch"]');await p.waitForTimeout(400);await p.screenshot({path:OUT+'/kid-sheet.png'});await p.close();
 // mock screens
 const mk=async(name,role,f,act)=>{const q=await ctx.newPage();await q.route('https://cecfxssvnilpffismajp.supabase.co/**',r=>{const fn=r.request().url().split('/').pop();r.fulfill({status:200,contentType:'application/json',body:fn==='get_state'?JSON.stringify(mock(role,f)):''})});
   await q.goto(APP+'?k=mock');await q.waitForTimeout(900);if(act)await act(q);await q.screenshot({path:OUT+'/'+name+'.png'});await q.close()};
 await mk('parent-queue','parent',null,async q=>{await q.evaluate(()=>window.scrollTo(0,document.querySelector('main').offsetTop-10));await q.waitForTimeout(300)});
 await mk('kid-reveal','kid',s=>{s.milestones.find(m=>m.id==='ext').seen=false},async q=>{await q.waitForTimeout(1600)});
 await mk('parent-sheet','parent',null,async q=>{await q.click('[data-spot="happy"]');await q.waitForTimeout(400)});
 await b.close()})();
