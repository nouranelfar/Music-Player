//step two
const cacheName = "site-cache-v2";
const files = [
  "/",
  "index.html",
  "main.js",
  "resources/lost-in-city-lights-145038.mp3",
  "resources/cover-1.jpg",
  "resources/cover-2.jpg",
  "resources/forest-lullaby-110624.mp3",
  "resources/gradient-bg-small.jpg",
  "resources/gradient-bg.jpg",
  "resources/Play_fill.svg",
  "resources/Stop_and_play_fill_reverse.svg",
  "resources/Stop_and_play_fill-1.svg",
  "resources/Stop_and_play_fill.svg",
  "resources/Inter/Inter-VariableFont_opsz\,wght.ttf",
  "resources/Outfit/Outfit-VariableFont_wght.ttf",
];
self.addEventListener("install",(event)=>{
  event.waitUntil(
    caches.open(cacheName).then((cache)=>{
      return cache.addAll(files);
    })
  )
});
//step three
self.addEventListener("fetch",(event)=>{
  event.respondWith(
    caches.match(event.request).then((response)=>{
      return response || fetch(event.request);
    })
  )
});