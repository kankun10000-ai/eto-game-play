/* ver1.21 ホーム画面に置けるアプリ(PWA)。電波がなくても遊べるように、ゲームのファイルを端末に保存する。
   ・HTML と .js は「ネット優先」(更新がすぐ届く。つながらないときは保存したもの)
   ・絵(.webp .jpg .png)は「保存したもの優先」
   ・はじめて開いたときに files.json(tools/make_filelist.js が作る)の全ファイルを保存する */
const CACHE='eto-game-v1';
self.addEventListener('install',e=>{ self.skipWaiting();
 e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html']).then(()=>fetch('files.json',{cache:'no-store'}).then(r=>r.ok?r.json():[]).then(list=>Promise.all(list.map(f=>c.add(f).catch(()=>null))))).catch(()=>null))); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())); });
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET') return; const u=new URL(r.url); if(u.origin!==location.origin) return;
 const isPic=/\.(webp|jpg|jpeg|png|svg)$/i.test(u.pathname);
 if(isPic){ e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return res; }))); return; }
 e.respondWith(fetch(r).then(res=>{ if(res.ok){ const cp=res.clone(); caches.open(CACHE).then(c=>c.put(r,cp)); } return res; }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html')))); });
