self.addEventListener("install", function(e){
    e.waitUntill(caches.open("tracker-cache").then(function(cache)
    {
        return cache.addAll([
            "/",
            "/index.html",
            "/style.css",
            "script.js",
            "/icon192.png",
            "/icon512.png",
            "/screenshot-960x1280.png"
            
        ]);
    })
);
});

self.addEventListener("fetch",function(e){
    e.respondWith(
        caches.match(e.request).then(function(response)
    {
        return response ||
        fetch(e.request);
    })
    );
});