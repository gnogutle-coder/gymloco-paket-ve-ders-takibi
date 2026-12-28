const {chromium}=require('playwright');const store={},pages=[];
const mock=()=>{const me=window.__me,own=me==='N',subs=[];
const emit=async()=>{const s=await __get();for(const x of subs)x.f({metadata:{fromCache:false},docs:Object.entries(s).filter(([k])=>k.startsWith(x.c+'/')&&k.split('/').length===x.c.split('/').length+1).map(([k,v])=>({id:k.split('/').pop(),data:()=>v}))})};window.__emit=emit;
const doc=p=>{if(p.split('/').length%2)throw new TypeError(p);return{id:p.split('/').pop(),set:async d=>{if(!own&&!(p+'/').startsWith('log/'+me+'/')){window.__den=1;throw{code:'invalid_argument'}}await __set(p,d)}}};let n=0;
const db={doc,collection:c=>({doc:()=>doc(c+'/'+me+Date.now()+(n++)),limit:()=>({onSnapshot:f=>{subs.push({c,f});emit()}})})};
window.claude={use:async k=>k==='db'?db:{isOwner:async()=>own,canEdit:async()=>true,id:async()=>me,profiles:async i=>Object.fromEntries(i.map(x=>[x,{name:{N:'Ada',U:'Can',H:'Deniz'}[x]}]))}}};
(async()=>{const b=await chromium.launch();const mk=async me=>{const c=await b.newContext({viewport:{width:390,height:900}});const p=await c.newPage();p.on('pageerror',e=>console.log('ERR',me,e.message));
await p.exposeFunction('__get',()=>store);await p.exposeFunction('__set',async(k,v)=>{store[k]=v;setTimeout(()=>pages.forEach(q=>q.evaluate(()=>__emit()).catch(()=>{})),10)});
await p.addInitScript(`window.__me='${me}';(${mock})()`);await p.route('https://**',r=>r.abort());await p.goto('file://'+require('path').resolve(__dirname,'../index.html'));pages.push(p);await p.waitForSelector('#heroBox button');return p};
const W=()=>new Promise(r=>setTimeout(r,250)),num=p=>p.textContent('.num'),all=async(m)=>{await W();console.log(m,await num(n),await num(u),await num(h))};
const n=await mk('N');await n.click('text=Paket ekle');await n.fill('#pName','Ortak');await n.click('#pGo');await W();
const u=await mk('U'),h=await mk('H');await W();console.log(await n.innerText('#pend'));
await n.click('#pend [data-a=asMem] >> nth=0');await W();await n.click('#pend [data-a=asPt]');await W();console.log('roles',JSON.stringify(Object.entries(store).filter(x=>x[0].startsWith('roles'))));
const add=async(p,t='done')=>{await p.click('[data-a=newL]');await p.selectOption('#lType',t);await p.click('#lGo');await W()};
await add(u);await all('9 9 9:');await add(h);await add(h,'late');await all('9 9 9:');
console.log('hoca onay butonu',await h.locator('[data-a=ok]').count(),'uye',await u.locator('#pend [data-a=ok]').count());

await u.click('#pend [data-a=ok] >> nth=0');await all('8 8 8:');
await n.click('#pend [data-a=no]');await n.fill('#nWhy','geldik');await n.click('#fNo button.no');await all('8 8 8:');
await h.click('[data-a=flt][data-id=no]');console.log(await h.innerText('#hist'));await h.click('[data-a=flt][data-id=all]');
await u.click('#hist [data-a=editL] >> nth=0');await u.fill('#lNote','bacak');await u.click('#lGo');await W();
await h.click('#hist [data-a=delL] >> nth=0');await W();console.log(await n.innerText('#pend'));
await n.click('#pend [data-a=ok]');await all('sil 9:');
await n.click('#hist [data-a=delL]');await all('10:');await n.click('#toast button');await all('9:');
await add(h,'pt');await u.click('#pend [data-a=ok]');await all('9:');await add(n);await all('8:');console.log(await u.innerText('#hist'));
await n.click('#openSet');await W();await n.selectOption('#rr1','pt').catch(e=>console.log(e.message));await n.click('#fSet .go');await all('uye->hoca, kayitlar kalir 8:');await add(u);await all('8:');

console.log('denied',await Promise.all([n,u,h].map(p=>p.evaluate(()=>window.__den||0))));
// reload from scratch
const z=await mk('U');console.log('reload',await num(z));await b.close()})()
