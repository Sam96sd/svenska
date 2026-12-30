// Replaces the old iSam service worker at /svenska/isam/: when a device checks for an update, this
// one installs, deletes the old iSam's offline copy, unregisters itself and reloads open iSam tabs,
// which then show the "iSam has moved" page. Svenska's own cache (scope /svenska/) is left alone.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys())
        if (name.includes('/isam/') || name.startsWith('ielts-')) await caches.delete(name)
      await self.registration.unregister()
      for (const client of await self.clients.matchAll({ type: 'window' }))
        client.navigate(client.url)
    })(),
  )
})
