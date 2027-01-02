const prefix = '21trainer:' + self.registration.scope + ':'
const version = 'f7e1ae84adc9f39d'
const current = prefix + version
const files = ["./app.css","./app.js","./dm-sans.woff2","./felt.png","./font-license.txt","./hand-license.txt","./icon-180.png","./icon-192.png","./icon-512.png","./icon.svg","./index.html","./manifest.webmanifest"]

self.addEventListener('message', event => {
  if (event.data === '21trainer:version') event.ports[0]?.postMessage(version)
})

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(current)
    await cache.addAll(files.map(path => new Request(path, { cache: 'reload' })))
    await self.skipWaiting()
  })())
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(name => name.startsWith(prefix) && name !== current)
      .map(name => caches.delete(name)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  const url = new URL(req.url)
  const path = url.pathname.slice(new URL(self.registration.scope).pathname.length)
  const asset = './' + (path || 'index.html')
  if (!files.includes(asset)) return
  event.respondWith((async () => {
    const cache = await caches.open(current)
    const hit = await cache.match(asset)
    if (hit) return hit
    const response = await fetch(req)
    if (response.ok) await cache.put(asset, response.clone())
    return response
  })())
})
