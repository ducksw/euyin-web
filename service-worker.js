const CACHE_NAME = "euyin-v1";

self.addEventListener("install", (event) => {
    console.log("SW: Instalando");

    self.skipWaiting();
});

self.addEventListener("activate", (event) => {
    console.log("SW: Activado");

    event.waitUntil(self.clients.claim());
});
