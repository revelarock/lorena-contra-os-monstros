// Guarda o jogo no aparelho para funcionar sem internet.
// Com internet, abre sempre a versão mais nova. Sem internet (ou se demorar mais de 4 s), abre a cópia guardada.
const CACHE = 'lorena-v2';
const ARQUIVOS = ['./', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png',
  'icones/mascara-192.png', 'icones/mascara-512.png', 'icones/apple-touch-icon.png', 'icones/favicon-48.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(ARQUIVOS.map(a => new Request(a, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('lorena-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const chave = r.mode === 'navigate' ? './' : r;   // qualquer página aberta é o próprio jogo
  const rede = fetch(chave === './' ? new Request('./', { cache: 'no-cache' }) : r).then(async resp => {
    if (resp.ok && !resp.redirected) await (await caches.open(CACHE)).put(chave, resp.clone());
    return resp;
  });
  e.waitUntil(rede.catch(() => {}));
  const guardado = caches.open(CACHE).then(c => c.match(chave));
  if (chave !== './') { e.respondWith(guardado.then(g => g || rede)); return; }
  const espera = new Promise(ok => setTimeout(ok, 4000)).then(() => guardado);
  e.respondWith(Promise.race([rede.catch(() => guardado), espera]).then(r => r || rede));
});
