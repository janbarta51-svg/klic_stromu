const CACHE_NAME = "klic-stromu-v3";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",

  "./img/bez-cerny.jpg",
  "./img/bez-cerveny.jpg",
  "./img/borovice-cerna.jpg",
  "./img/borovice-lesni.jpg",
  "./img/borovice-vejmutovka.jpg",
  "./img/briza-belokora.jpg",
  "./img/briza-pyrita.jpg",
  "./img/briza-trpaslici.jpg",
  "./img/cyprisek-lawsonuv.jpg",
  "./img/douglaska-tisolista.jpg",
  "./img/dub-cer.jpg",
  "./img/dub-cerveny.jpg",
  "./img/dub-letni.jpg",
  "./img/dub-pyrity.jpg",
  "./img/dub-zimni.jpg",
  "./img/habr-obecny.jpg",
  "./img/jalovec-chvojka.jpg",
  "./img/jalovec-obecny.jpg",
  "./img/jalovec-virginsky.jpg",
  "./img/jasan-pensylvansky.jpg",
  "./img/jasan-uzkolisty.jpg",
  "./img/jasan-ztepily.jpg",
  "./img/javor-babyka.jpg",
  "./img/javor-jasanolisty.jpg",
  "./img/javor-klen.jpg",
  "./img/javor-mlec.jpg",
  "./img/javor-stribrny.jpg",
  "./img/javor-tatarsky.jpg",
  "./img/jedle-belokora.jpg",
  "./img/jedle-kavkazska.jpg",
  "./img/jedle-obrovska.jpg",
  "./img/jedle-ojinena.jpg",
  "./img/jilm-habrolisty.jpg",
  "./img/jilm-horsky.jpg",
  "./img/jilm-vaz.jpg",
  "./img/lipa-srdcita.jpg",
  "./img/lipa-stribrna.jpg",
  "./img/lipa-velkolista.jpg",
  "./img/liska-obecna.jpg",
  "./img/liska-turecka.jpg",
  "./img/olse-lepkava.jpg",
  "./img/olse-seda.jpg",
  "./img/olse-zelena.jpg",
  "./img/pajasan-zlaznaty.jpg",
  "./img/platan-javorolisty.jpg",
  "./img/smrk-omorika.jpg",
  "./img/smrk-pichlavy.jpg",
  "./img/smrk-sivy.jpg",
  "./img/smrk-ztepily.jpg",
  "./img/topol-bily.jpg",
  "./img/topol-cerny.jpg",
  "./img/topol-kanadsky.jpg",
  "./img/topol-osika.jpg",
  "./img/topol-sedy.jpg",
  "./img/trnovnik-akat.jpg",
  "./img/vrba-bila.jpg",
  "./img/vrba-jiva.jpg",
  "./img/vrba-kosikarska.jpg",
  "./img/vrba-krehka.jpg",
  "./img/vrba-lykovcova.jpg",
  "./img/vrba-nachova.jpg",
  "./img/vrba-petimuzna.jpg",
  "./img/vrba-popelava.jpg",
  "./img/vrba-slezska.jpg",
  "./img/vrba-trojmuzna.jpg",
  "./img/vrba-usata.jpg",
  "./img/zerav-obrovsky.jpg",
  "./img/zerav-zapadni.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});