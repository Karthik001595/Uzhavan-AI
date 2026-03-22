// ════════════════════════════════════════════════════════════════
// UZHAVAN AI — SERVICE WORKER FOR OFFLINE SUPPORT
// ════════════════════════════════════════════════════════════════

const CACHE_NAME = 'uzhavan-v1';
const STATIC_CACHE = [
    '/',
    '/dashboard',
    '/frontend/uzhavan-showcase.html',
    // Add more critical assets
];

// Install Service Worker
self.addEventListener('install', (event) => {
    console.log('🌾 Service Worker: Installing...');
    event.waitUntil(
        caches.open(CACHE_NAME).then((cache) => {
            console.log('🌾 Service Worker: Caching static assets');
            return cache.addAll(STATIC_CACHE);
        })
    );
    self.skipWaiting();
});

// Activate Service Worker
self.addEventListener('activate', (event) => {
    console.log('🌾 Service Worker: Activating...');
    event.waitUntil(
        caches.keys().then((cacheNames) => {
            return Promise.all(
                cacheNames.map((cache) => {
                    if (cache !== CACHE_NAME) {
                        console.log('🌾 Service Worker: Deleting old cache', cache);
                        return caches.delete(cache);
                    }
                })
            );
        })
    );
    return self.clients.claim();
});

// Fetch Strategy: Network First, Cache Fallback
self.addEventListener('fetch', (event) => {
    if (event.request.url.includes('/api/')) {
        // API requests: Network only, store successful responses
        event.respondWith(
            fetch(event.request)
                .then((response) => {
                    // Clone and cache successful API responses
                    const responseClone = response.clone();
                    caches.open(CACHE_NAME).then((cache) => {
                        cache.put(event.request, responseClone);
                    });
                    return response;
                })
                .catch(() => {
                    // If offline, try to return cached response
                    return caches.match(event.request).then((cached) => {
                        if (cached) {
                            return cached;
                        }
                        // Return offline message
                        return new Response(
                            JSON.stringify({
                                success: false,
                                offline: true,
                                message: 'நீங்கள் இணையத்தில் இல்லை. தயவுசெய்து பின்னர் முயற்சிக்கவும்.'
                            }),
                            { headers: { 'Content-Type': 'application/json' } }
                        );
                    });
                })
        );
    } else {
        // Static assets: Cache First
        event.respondWith(
            caches.match(event.request).then((cached) => {
                return cached || fetch(event.request);
            })
        );
    }
});