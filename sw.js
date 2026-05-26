/**
 * NO PLAN ROUTE — Service Worker
 * Offline support for PWA
 */

const CACHE_NAME = 'npr-v1';
const STATIC_ASSETS = [
    '/',
    '/index.html',
    '/map.html',
    '/browse.html',
    '/ai.html',
    '/privacy.html',
    '/terms.html',
    '/assets/css/main.css',
    '/assets/css/map.css',
    '/assets/js/app.js',
    '/assets/js/places.js',
    '/assets/js/map.js',
    '/assets/data/places.json',
    '/assets/data/cities.json',
    '/assets/data/categories.json',
    '/manifest.json'
];

// Install — cache static assets
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            return cache.addAll(STATIC_ASSETS);
        })
    );
    self.skipWaiting();
});

// Activate — clean old caches
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
            );
        })
    );
    self.clients.claim();
});

// Fetch — cache-first for static, network-first for tiles
self.addEventListener('fetch', (event) => {
    const url = new URL(event.request.url);

    // Cache-first for static assets
    if (STATIC_ASSETS.some(asset => url.pathname === asset || url.pathname.endsWith(asset))) {
        event.respondWith(
            caches.match(event.request).then((cached) => {
                return cached || fetch(event.request).then((response) => {
                    const clone = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                    return response;
                });
            })
        );
        return;
    }

    // Network-first for map tiles
    if (url.hostname.includes('basemaps.cartocdn.com')) {
        event.respondWith(
            fetch(event.request).then((response) => {
                const clone = response.clone();
                caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
                return response;
            }).catch(() => {
                return caches.match(event.request);
            })
        );
        return;
    }

    // Network-first for everything else
    event.respondWith(
        fetch(event.request).catch(() => {
            return caches.match(event.request);
        })
    );
});
