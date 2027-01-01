const root=new URL("./",self.location.href);
self.addEventListener("activate",event=>event.waitUntil(self.clients.claim()));
self.addEventListener("fetch",event=>{
 const r=event.request,url=new URL(r.url);
 if(r.method!=="GET"||!url.href.startsWith(root.href))return;
 const home=r.mode==="navigate"&&(url.pathname===root.pathname||url.pathname===root.pathname+"index.html");
 if(!home&&!/\.(js|css|png|webmanifest|svg)$/.test(url.pathname))return;
 event.respondWith((async()=>{
   const cache=await caches.open("practice-studio-61");
   if(home){
     try{return await fetch(r)}catch{return (await cache.match(new URL("index.html",root).href))||Response.error()}
   }
   return (await cache.match(r))||fetch(r);
 })());
});
