const VERSION = '%%version%%'

const CACHE_KEYS = {
    PRE_CACHE: `precache-${VERSION}`,
    RUNTIME: `runtime-${VERSION}`
}

// Define URLS that we don't want to end up in the cache, This could have been set
// from outside too, so merge that if set
const EXCLUDED_URLS = ['chrome-extension']

// Define URLS that we want to be cached when the worker is installed. This could have been set
// from outside too, so merge that if set
const PRE_CACHE_URLS = [
    %%cacheFiles%%
    '/offline'
]

// Define some ignored hosts. This could have been set
// from outside too, so merge that if set
const IGNORED_HOSTS = ['maps.googleapis.com']

// Define some hosts to ignore for runtime caching. This could have been set
// from outside too, so merge that if set
const RUNTIME_IGNORED_HOSTS = ['maps.googleapis.com', 'youtube.com']

/**
 * Takes an array of strings and puts them in a named cache store
 *
 * @param {String} cacheName
 * @param {Array} items=[]
 */
const addItemsToCache = function(cacheName, items = []) {
    caches.open(cacheName).then(cache => cache.addAll(items))
}

self.addEventListener('install', evt => {
    self.skipWaiting()

    addItemsToCache(CACHE_KEYS.PRE_CACHE, PRE_CACHE_URLS)
})

self.addEventListener('activate', evt => {
    // Look for any old caches that don't match our set and clear them out
    evt.waitUntil(
        caches.keys().then(async cacheNames => {
            // Enable navigation preload if it's supported.
            // See https://developers.google.com/web/updates/2017/02/navigation-preload
            if ('navigationPreload' in self.registration) {
                await self.registration.navigationPreload.enable()
            }

            const itemsToDelete = cacheNames.filter(
                item => !Object.values(CACHE_KEYS).includes(item)
            )

            await Promise.all(itemsToDelete.map(item => caches.delete(item)))

            self.clients.claim()
        })
    )
})

self.addEventListener('fetch', evt => {
    const { hostname } = new URL(evt.request.url)
    const request = evt.request

    // Check we don't want to ignore this host
    if (IGNORED_HOSTS.indexOf(hostname) >= 0) {
        return
    }

    // Check we don't want to ignore this URL
    if (EXCLUDED_URLS.some(page => request.url.indexOf(page) > -1)) {
        return
    }

    // No posts
    if (request.method === 'POST') {
        return
    }

    const isHtml =
        request.mode === 'navigate' || request.headers.get('Accept').includes('text/html')

    // cache first, update later
    evt.respondWith(
        caches.match(request).then(async cachedResponse => {
            // return cache first and mark to update cache
            if (cachedResponse) {
                return cachedResponse
            }

            const cache = await caches.open(CACHE_KEYS.RUNTIME)
            let response

            // try and grab the reload response, else fetch
            try {
                if (isHtml) {
                    const preloadResponse = await evt.preloadResponse
                    if (preloadResponse) {
                        response = preloadResponse
                    }
                }

                if (!response) {
                    response = await fetch(request)
                }
            } catch (error) {
                if (isHtml) {
                    return caches.match('/mycode/offline')
                }

                return
            }

            // If we're ignoring runtime caching on this host,
            // we only want to return the response
            if (RUNTIME_IGNORED_HOSTS.indexOf(hostname) > -1) {
                return response
            }

            // Else, put the new response in cache and return it
            await cache.put(request, response.clone())
            return response
        })
    )

    // update cache
    evt.waitUntil(
        caches.open(CACHE_KEYS.RUNTIME).then(async cache => {
            var clientId = evt.resultingClientId !== '' ? evt.resultingClientId : evt.clientId
            let response

            // try and grab the reload response, else fetch
            try {
                if (isHtml) {
                    const preloadResponse = await evt.preloadResponse
                    if (preloadResponse) {
                        response = preloadResponse
                    }
                }

                if (!response) {
                    response = await fatch(request)
                }
            } catch (error) {
                return
            }

            // If we're ignoring runtime caching on this host,
            // we only want to return the response
            if (RUNTIME_IGNORED_HOSTS.indexOf(hostname) > -1) {
                return response
            }

            // if is html and new html is detected, notify user to refresh
            if (clientId && isHtml) {
                const compareResponse = response.clone()

                const cachedResponse = await caches.match(request)
                if (!cachedResponse) {
                    return
                }

                const fetchResponseText = await compareResponse.text()
                const cachedResponseText = await cachedResponse.text()

                if (cachedResponseText.localeCompare(fetchResponseText) !== 0) {
                    const client = await clients.get(clientId)
                    if (!client) {
                        return
                    }

                    client.postMessage({
                        update: true
                    })
                }
            }

            // Else, put the new response in cache and return it
            await cache.put(request, response.clone())
            return response
        })
    )
})
