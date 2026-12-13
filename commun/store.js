// Petite couche de stockage partagée par tous les jeux du site.
// - En ligne : Firebase Realtime Database (si commun/config.js est rempli)
// - Sinon : mode test local (localStorage, entre onglets d'un même navigateur)
window.Store = (function () {
  const cfg = window.FIREBASE_CONFIG;
  const enLigne = !!(cfg && cfg.databaseURL && window.firebase);

  if (enLigne) {
    firebase.initializeApp(cfg);
    const db = firebase.database();
    return {
      enLigne: true,
      set: (p, v) => db.ref(p).set(v),
      update: (p, v) => db.ref(p).update(v),
      remove: (p) => db.ref(p).remove(),
      get: (p) => db.ref(p).get().then((s) => s.val()),
      on(p, cb) {
        const r = db.ref(p);
        const h = (s) => cb(s.val());
        r.on('value', h, (e) => console.error(e));
        return () => r.off('value', h);
      },
      // horodatage du serveur (même horloge pour tous les appareils)
      horodatage: () => firebase.database.ServerValue.TIMESTAMP,
      onConnexion(cb) {
        const r = db.ref('.info/connected');
        r.on('value', (s) => cb(!!s.val()));
      },
    };
  }

  // ---------- mode test local ----------
  // Chaque écriture est rangée sous sa propre clé localStorage (évite que deux onglets s'écrasent).
  const PRE = 'stageanim-local:';
  const parts = (p) => p.split('/').filter(Boolean);
  const norm = (p) => parts(p).join('/');
  const getAt = (o, p) => parts(p).reduce((a, k) => (a == null ? null : a[k] ?? null), o);
  function setAt(o, p, v) {
    const ks = parts(p); let a = o;
    for (let i = 0; i < ks.length - 1; i++) { if (typeof a[ks[i]] !== 'object' || a[ks[i]] === null) a[ks[i]] = {}; a = a[ks[i]]; }
    const last = ks[ks.length - 1];
    if (v === null || v === undefined) delete a[last]; else a[last] = JSON.parse(JSON.stringify(v));
  }
  function lire() {
    const cles = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE)) cles.push(k.slice(PRE.length)); }
    cles.sort((x, y) => parts(x).length - parts(y).length);
    const d = {}; cles.forEach((k) => setAt(d, k, JSON.parse(localStorage.getItem(PRE + k)))); return d;
  }
  const ecouteurs = new Set();
  function notifier() { const d = lire(); ecouteurs.forEach((l) => l.cb(getAt(d, l.p))); }
  function poser(p, v) {
    p = norm(p);
    for (let i = localStorage.length - 1; i >= 0; i--) { const k = localStorage.key(i); if (k && k.startsWith(PRE + p + '/')) localStorage.removeItem(k); }
    localStorage.setItem(PRE + p, JSON.stringify(v === undefined ? null : v));
  }
  function ecrire(fn) { fn(); setTimeout(notifier, 0); return Promise.resolve(); }
  window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith(PRE)) notifier(); });
  return {
    enLigne: false,
    set: (p, v) => ecrire(() => poser(p, v)),
    update: (p, v) => ecrire(() => Object.keys(v).forEach((k) => poser(p + '/' + k, v[k]))),
    remove: (p) => ecrire(() => poser(p, null)),
    get: (p) => Promise.resolve(getAt(lire(), p)),
    on(p, cb) { const l = { p, cb }; ecouteurs.add(l); setTimeout(() => cb(getAt(lire(), p)), 0); return () => ecouteurs.delete(l); },
    horodatage: () => Date.now(),
    onConnexion(cb) { cb(true); },
  };
})();

// Petits utilitaires communs
window.Util = {
  echapper: (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])),
  id: () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4),
  codePartie: () => { const L = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; let s = ''; for (let i = 0; i < 4; i++) s += L[Math.floor(Math.random() * L.length)]; return s; },
  melanger(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; },
  duree(ms) { if (!ms && ms !== 0) return '–'; const s = Math.round(ms / 1000); return Math.floor(s / 60) + ' min ' + String(s % 60).padStart(2, '0'); },
  qrSvg(texte, taille) {
    const qr = qrcode(0, 'M'); qr.addData(texte); qr.make();
    const n = qr.getModuleCount(), m = 2, t = n + 2 * m; let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + m},${r + m}h1v1h-1z`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" width="${taille}" height="${taille}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
  },
};
