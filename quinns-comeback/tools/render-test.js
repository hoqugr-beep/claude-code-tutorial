const {chromium}=require('playwright');
const ms=[["quad",0,"Waking up the quad","2026-11-27","claim","approved",true],["ext",0,"Full knee extension","2026-12-11","claim","claimed",false],["crutch",0,"Ditching the crutches","2026-12-18","claim","open",false],["happy",0,"Happy Knee","2026-12-25","claim","open",false],["brace",1,"Ditching the brace","2027-01-08","claim","open",false],["stairs",1,"Stair mastery","2027-01-22","claim","open",false],["sls",1,"Single-leg squat","2027-02-05","claim","open",false],["quad80",2,"80% quad","2027-03-27","claim","open",false],["run",2,"Run","2027-04-10","claim","open",false],["jump",2,"Jump","2027-05-13","claim","open",false],["rts",3,"RTS test","2027-08-13","claim","open",false],["practice",3,"Practice","2027-09-01","claim","open",false],["game",3,"Game","2027-10-13","claim","open",false],["bday18",4,"18th birthday","2027-09-19","date","open",false],["surgiversary",4,"One year","2027-11-13","date","open",false],["umass",4,"Signing day: UMass Women's Lacrosse","2027-11-15","finale","open",false],["finish",4,"Finish line","2027-12-01","date","open",false],["m1",4,"One month since surgery","2026-12-13","date","open",false],["m3",4,"Three months","2027-02-13","date","open",false]];
function state(role){return {role,today:"2026-12-01",stars:12,settings:{name:"Sam",surgery_date:"2026-11-13",birthday:"2009-09-19",sport:"UMass Women's Lacrosse"},
 milestones:ms.map(([id,phase,title,t,kind,status,seen],i)=>({id,sort:i*10,phase,title,descr:"Details here.",typical:"Weeks 1–2",target_date:t,kind,status,claimed_at:"2026-11-30T12:00:00Z",approved_at:status==='approved'?"2026-11-29T12:00:00Z":null,seen:role==='kid'?(id==='quad'?false:seen):seen,stars:10,has_reward:id!=='crutch',reward:role==='parent'||status==='approved'?'Sushi night':null})),
 entries:[{id:2,at:"2026-12-01T15:00:00Z",day:"2026-12-01",who:"kid",pt:true,bend:92,pain:3,swell:"a little",body:"Felt good"},{id:1,at:"2026-11-29T15:00:00Z",day:"2026-11-29",who:"parent",pt:false,bend:80,pain:null,swell:null,body:"Proud of you!"}],
 shop:[{id:1,text:"Movie night",cost:5,claimed:false},{id:2,text:"Day trip",cost:25,claimed:false}]}}
(async()=>{const b=await chromium.launch();
 for(const [role,w] of [['kid',390],['parent',1280]]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
  await p.route('https://fonts.googleapis.com/**',r=>r.abort());
  await p.route('https://cecfxssvnilpffismajp.supabase.co/**',r=>{const fn=r.request().url().split('/').pop();r.fulfill({status:200,contentType:'application/json',body:fn==='get_state'?JSON.stringify(state(role)):''})});
  await p.goto('file://'+process.argv[2]+'#k=test');await p.waitForTimeout(1200);
  await p.screenshot({path:process.argv[3]+'/'+role+'.png',fullPage:false});
  const modal=await p.$eval('#scrim',e=>!e.hidden);const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
  console.log(role,'errors:',errs,'modalOpen:',modal,'scrollWidth:',sw,'locked shown:',await p.$$eval('.mystery',e=>e.length),'reward inputs:',await p.$$eval('[data-spot]',e=>e.length));
  if(modal){await p.click('#yay');await p.waitForTimeout(500);}
  if(modal){await p.waitForTimeout(400)};await p.screenshot({path:process.argv[3]+"/"+role+"-full.png",fullPage:true});await p.close()}
 await b.close()})();
