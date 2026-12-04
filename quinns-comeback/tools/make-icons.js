const {chromium}=require('playwright');const fs=require('fs');const dir=process.argv[2];
(async()=>{const b=await chromium.launch();const p=await b.newPage();
for(const n of [180,192,512]){await p.setViewportSize({width:n,height:n});
fs.writeFileSync(dir+'/i.html',`<html><body style="margin:0;width:${n}px;height:${n}px;display:grid;place-items:center;overflow:hidden;background:repeating-linear-gradient(90deg,#4f9a42 0 ${n/7}px,#478f3b ${n/7}px ${2*n/7}px)"><img src="umass-logo.webp" style="width:${Math.round(n*.8)}px;height:auto"></body></html>`);
await p.goto('file://'+dir+'/i.html');await p.waitForTimeout(200);await p.screenshot({path:'/home/user/claude-code-tutorial/acl-app/icon-'+n+'.png'})}
await b.close()})();
