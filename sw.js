// Only cache this site's public app shell. Never cache sync traffic.
const name='tw-shell-378c0cdc90595a55';
const root=new URL('./',self.location.href).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const r=await fetch(root,{cache:'reload',credentials:'omit'});
 if(!r.ok||!r.headers.get('Content-Type')?.includes('text/html'))throw Error('Offline cache unavailable');
 const cache=await caches.open(name);await cache.put(root,r);await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith('tw-shell-')&&key!==name)await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 const u=new URL(req.url);u.search='';u.hash='';
 if(req.method!=='GET'||req.mode!=='navigate'||![root,root+'index.html'].includes(u.href))return;
 event.respondWith((async()=>{
   try{const r=await fetch(req);if(r.ok)return r}catch{}
   return (await caches.open(name)).match(root);
 })());
});
