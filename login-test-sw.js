// 로그인 시험 페이지 설치용 최소 서비스 워커. 요청을 그대로 네트워크로 넘긴다(캐시하지 않음).
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (e) => e.respondWith(fetch(e.request)))
