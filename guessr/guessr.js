// Outils communs à la page joueur et à l'écran formateur de « EEIF Guessr »
window.G = {
  // Texte [fr, he] en HTML selon la version ('fr' ou 'bi' = hébreu + français)
  tx(t, version) {
    const E = Util.echapper;
    const [fr, he] = Array.isArray(t) ? t : [t, ''];
    if (version !== 'bi' || !he) return `<span>${E(fr)}</span>`;
    return `<div class="he" dir="rtl">${E(he)}</div><div class="fr">${E(fr)}</div>`;
  },
  L(fr, he, version) {
    const E = Util.echapper;
    return version === 'bi' ? `<span class="he" dir="rtl">${E(he)}</span> <span class="fr-l">· ${E(fr)}</span>` : E(fr);
  },
  salle: (id) => GUESSR.salles.find((s) => s.id === id),
  essaisMax: (salle) => salle.erreurs.length + GUESSR.ESSAIS_EN_PLUS,

  // Erreur touchée au point (x, y) en % ; renvoie l'erreur ou null
  erreurEn(salle, x, y) {
    const m = GUESSR.MARGE;
    return salle.erreurs.find((e) => e.zones.some((z) => x >= z.x - m && x <= z.x + z.w + m && y >= z.y - m && y <= z.y + z.h + m)) || null;
  },

  // Où en est un joueur dans une salle
  etat(joueur, salle) {
    const d = (joueur && joueur.s && joueur.s[salle.id]) || {};
    const taps = Object.values(d.t || {});            // [x, y, idErreur ou '']
    const trouves = new Set(taps.map((t) => t[2]).filter(Boolean));
    const rates = taps.filter((t) => !t[2]).length;
    const restants = G.essaisMax(salle) - rates - trouves.size;
    const complet = trouves.size === salle.erreurs.length || restants <= 0;
    return { taps, trouves, rates, restants, complet, fini: !!d.fin };
  },
  score(joueur) { return GUESSR.salles.reduce((s, x) => s + G.etat(joueur, x).trouves.size, 0); },
  rates(joueur) { return GUESSR.salles.reduce((s, x) => s + G.etat(joueur, x).rates, 0); },
  nbFinies(joueur) { return GUESSR.salles.filter((x) => G.etat(joueur, x).fini).length; },

  // Classement : erreurs trouvées, puis moins de touches ratées, puis le plus rapide
  classement(joueurs) {
    return Object.entries(joueurs || {})
      .map(([pid, j]) => ({ pid, nom: j.nom, score: G.score(j), rates: G.rates(j), finies: G.nbFinies(j),
        temps: j.fin && j.debut ? j.fin - j.debut : null }))
      .sort((a, b) => b.score - a.score || a.rates - b.rates || (a.temps ?? 1e15) - (b.temps ?? 1e15) || a.nom.localeCompare(b.nom))
      .map((l, i) => ({ ...l, rang: i + 1 }));
  },
};
