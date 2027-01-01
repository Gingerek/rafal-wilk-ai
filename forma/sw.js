self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.mode==='navigate')e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>new Response('<meta charset=utf-8><meta name=viewport content="width=device-width"><h2>Forma 2027</h2>Połącz się z internetem i <a href="./index.html">spróbuj ponownie</a>.',{headers:{'Content-Type':'text/html;charset=utf-8'}})))
})
