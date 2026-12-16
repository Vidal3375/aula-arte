/* Service worker: guarda la app en el dispositivo para que funcione sin conexión.
   IMPORTANTE: cada vez que cambies algo, sube el número de VERSION (v1 → v2…)
   para que los alumnos reciban la versión nueva. */
const VERSION = "aula-arte-v5";
const ARCHIVOS = [
  "./", "./index.html", "./estilos.css", "./js/app.js", "./manifest.webmanifest",
  "./icon.svg", "./icon-180.png", "./icon-192.png", "./icon-512.png",
  "./datos/arte-griego.js",
  "./datos/arte-romano.js",
  "./datos/arte-islamico.js",
  "./img/esquemas/ordenes.jpg",
  "./img/esquemas/postura.jpg",
  "./img/esquemas/teatro.jpg",
  "./img/esquemas/templo.jpg",
  "./img/griego/apoxiomeno.jpg",
  "./img/griego/atenea-nike.jpg",
  "./img/griego/auriga-delfos.jpg",
  "./img/griego/cariatides.jpg",
  "./img/griego/discobolo.jpg",
  "./img/griego/doriforo.jpg",
  "./img/griego/epidauro.jpg",
  "./img/griego/hermes-praxiteles.jpg",
  "./img/griego/kouros-anavysos.jpg",
  "./img/griego/metopa-partenon.jpg",
  "./img/griego/partenon.jpg",
  "./img/griego/pergamo-atenea-gea.jpg",
  "./img/griego/venus-milo.jpg",
  "./img/griego/victoria-samotracia.jpg",
  "./img/esquemas-romano/basilica.jpg",
  "./img/esquemas-romano/ciudad.jpg",
  "./img/esquemas-romano/coliseo.jpg",
  "./img/esquemas-romano/domus.jpg",
  "./img/esquemas-romano/estilos.jpg",
  "./img/esquemas-romano/teatro.jpg",
  "./img/esquemas-romano/templo.jpg",
  "./img/romano/acueducto-segovia.jpg",
  "./img/romano/arco-tito.jpg",
  "./img/romano/augusto-prima-porta.jpg",
  "./img/romano/basilica-majencio.jpg",
  "./img/romano/coliseo.jpg",
  "./img/romano/columna-trajano.jpg",
  "./img/romano/maison-carree.jpg",
  "./img/romano/marco-aurelio.jpg",
  "./img/romano/panteon.jpg",
  "./img/romano/puente-alcantara.jpg",
  "./img/romano/relieve-arco-tito.jpg",
  "./img/romano/relieve-columna-trajano.jpg",
  "./img/romano/teatro-merida.jpg",
  "./img/esquemas-islamico/arco-mixtilineo.jpg",
  "./img/esquemas-islamico/arcos.jpg",
  "./img/esquemas-islamico/arrayanes.jpg",
  "./img/esquemas-islamico/cupula-macsura.jpg",
  "./img/esquemas-islamico/doble-arqueria.jpg",
  "./img/esquemas-islamico/dos-hermanas.jpg",
  "./img/esquemas-islamico/embajadores.jpg",
  "./img/esquemas-islamico/mezquita.jpg",
  "./img/esquemas-islamico/mihrab-aljaferia.jpg",
  "./img/esquemas-islamico/mihrab-cordoba.jpg",
  "./img/esquemas-islamico/planta-alhambra.jpg",
  "./img/esquemas-islamico/planta-aljaferia.jpg",
  "./img/esquemas-islamico/planta-cordoba.jpg",
  "./img/esquemas-islamico/planta-nazaries.jpg",
  "./img/esquemas-islamico/salon-dorado.jpg",
  "./img/islamico/alhambra.jpg",
  "./img/islamico/aljaferia.jpg",
  "./img/islamico/giralda.jpg",
  "./img/islamico/mezquita-cordoba.jpg",
  "./img/islamico/santa-sofia.jpg",
  "./img/islamico/torre-san-martin.jpg",
  "./datos/arte-romanico.js",
  "./datos/repaso-general.js",
  "./img/repaso/pantocrator-leon.jpg",
  "./img/repaso/pantocrator-segovia.jpg",
  "./img/repaso/pantocrator-toledo.jpg",
  "./img/esquemas-romanico/camino.jpg",
  "./img/esquemas-romanico/conques.jpg",
  "./img/esquemas-romanico/planta-fromista.jpg",
  "./img/esquemas-romanico/planta-santiago.jpg",
  "./img/esquemas-romanico/portada.jpg",
  "./img/esquemas-romanico/seccion.jpg",
  "./img/esquemas-romanico/tetramorfo.jpg",
  "./img/romanico/conques.jpg",
  "./img/romanico/durham.jpg",
  "./img/romanico/espira.jpg",
  "./img/romanico/fromista.jpg",
  "./img/romanico/pisa.jpg",
  "./img/romanico/portico-gloria.jpg",
  "./img/romanico/san-sernin.jpg",
  "./img/romanico/santiago.jpg",
  "./img/romanico/silos-duda.jpg",
  "./img/romanico/tahull.jpg",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(ARCHIVOS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Imágenes: primero la copia guardada (rápido). Resto: primero internet (siempre lo último) y, sin conexión, la copia.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;

  if (req.destination === "image") {
    e.respondWith(
      caches.match(req).then((guardada) => guardada || fetch(req).then((res) => {
        const copia = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copia));
        return res;
      }))
    );
    return;
  }

  e.respondWith(
    fetch(req)
      .then((res) => {
        const copia = res.clone();
        caches.open(VERSION).then((c) => c.put(req, copia));
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
