const V='pika-v427';const SHELL=['./','./index.html','./catalog.json','./manifest.webmanifest','./icon-192.png','./icon-512.png','./apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='pika-photos'&&k!=='pika-hd2'&&k!=='pika-shops2').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.pathname.includes('/admin')||u.pathname.includes('/family/')||u.pathname.endsWith('.mp4'))return;
  /* card photos added by the admin: each has its own file name, so a saved copy never goes stale */
  if(u.hostname.endsWith('.supabase.co')&&u.pathname.includes('/object/public/card-photos/')){e.respondWith(caches.open('pika-photos').then(c=>c.match(u.href).then(m=>m||fetch(u.href,{mode:'cors',credentials:'omit'}).then(res=>{if(res.ok)c.put(u.href,res.clone());return res}))));return}
  /* sharp card pictures: kept on the phone once seen */
  if(u.origin===location.origin&&u.pathname.includes('/hd/')){e.respondWith(caches.open('pika-hd2').then(c=>c.match(u.pathname).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(u.pathname,res.clone());return res}))));return}
  /* shop logos: kept on the phone once seen. Bump the number when a picture is replaced */
  if(u.origin===location.origin&&u.pathname.includes('/shops/')){e.respondWith(caches.open('pika-shops2').then(c=>c.match(u.pathname).then(m=>m||fetch(r).then(res=>{if(res.ok)c.put(u.pathname,res.clone());return res}))));return}
  if(u.origin===location.origin&&(r.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('catalog.json'))){
    e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put(r.mode==='navigate'?'./index.html':r,c));return res}).catch(()=>caches.match(r.mode==='navigate'?'./index.html':r).then(m=>m||caches.match('./'))));return}
  if(u.origin===location.origin||/(fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com)$/.test(u.hostname)){
    e.respondWith(caches.match(r).then(m=>{const f=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res}).catch(()=>m);return m||f}))}});
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){d={title:'PiKa Miles',body:e.data?e.data.text():''}}
  const jobs=[self.registration.showNotification(d.title||'PiKa Miles',{body:d.body||'',icon:'icon-192.png',tag:d.tag||undefined,data:{url:d.url||'./',id:d.tag||''}})];
  if(d.n!=null&&self.navigator&&self.navigator.setAppBadge)jobs.push((d.n>0?self.navigator.setAppBadge(d.n):self.navigator.clearAppBadge()).catch(()=>{}));
  e.waitUntil(Promise.all(jobs))});
self.addEventListener('notificationclick',e=>{e.notification.close();const dt=e.notification.data||{},u=new URL(dt.url||'./',self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){c.postMessage(/[?&](go|shop)=/.test(u)?{t:'go',url:u}:{t:'req',id:dt.id});return c.focus()}}return clients.openWindow(u)}))});
