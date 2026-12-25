/* 운동 앱 오프라인 캐시 — 헬스장처럼 신호가 약한 곳에서도 화면과 기록이 열리게 한다.
   앱을 새로 올릴 때는 CACHE 이름의 v 숫자를 올리면 예전 캐시가 지워진다. */
var CACHE = 'workout-app-v107';
var ASSETS = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(ASSETS);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { return k === CACHE ? null : caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  /* 외부 호스트(garmin-proxy.workers.dev · open-meteo.com) 호출은 손대지 않고 그대로 통과
     — 가민 동기화·날씨가 서비스워커 캐시에 가로막히지 않게 */
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    /* 화면은 네트워크 우선 — 새 버전이 바로 보이고, 실패하면 캐시로 연다 */
    e.respondWith(fetch(req).then(function (res) {
      /* v96 — 실패 응답(404·500·오류)은 캐시에 넣지 않는다. 정상 응답만 index.html 로 복사 */
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
      }
      return res;
    }).catch(function () {
      return caches.match('./index.html').then(function (r) { return r || caches.match('./'); });
    }));
    return;
  }

  e.respondWith(caches.match(req).then(function (hit) {
    if (hit) return hit;
    return fetch(req).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(req, copy); });
      }
      return res;
    });
  }));
});
