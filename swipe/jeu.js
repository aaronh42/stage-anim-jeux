// Fonctions communes à l'écran joueur et à l'écran formateur du jeu « Bien ou pas bien ? »
window.Jeu = {
  RACINE: 'parties-swipe/',
  media: (id) => window.MEDIAS.find((m) => m.id === id),
  libelle: (c) => (c === 'droite' ? 'Bien 👍' : 'Pas bien 👎'),
  score(j) {
    const rep = (j && j.rep) || {};
    return window.MEDIAS.reduce((s, m) => s + (rep[m.id] && rep[m.id].c === m.bonne ? 1 : 0), 0);
  },
  nbReponses: (j) => Object.keys((j && j.rep) || {}).filter((id) => Jeu.media(id)).length,
  // Classement : score décroissant, puis temps le plus court ; les non-finis après.
  // En mode écran projeté, le temps = somme des délais de réponse (depuis l'affichage de chaque média).
  classement(joueurs, etat) {
    const projete = etat && etat.mode === 'ecran';
    const debuts = (etat && etat.debuts) || {};
    const tempsProjete = (j) => Object.entries(j.rep || {}).reduce((s, [id, r]) => s + (debuts[id] && r.t ? Math.max(0, r.t - debuts[id]) : 0), 0);
    return Object.entries(joueurs || {})
      .map(([pid, j]) => {
        const fini = projete ? true : !!j.fin;
        const temps = projete ? tempsProjete(j) : (j.fin && j.debut ? j.fin - j.debut : null);
        return { pid, nom: j.nom, score: Jeu.score(j), n: Jeu.nbReponses(j), fini, temps };
      })
      .sort((a, b) => b.score - a.score || (b.fini - a.fini) || (a.temps ?? 1e15) - (b.temps ?? 1e15) || a.nom.localeCompare(b.nom))
      .map((l, i) => ({ ...l, rang: i + 1 }));
  },
  // Statistiques d'un média : qui a répondu quoi
  stats(id, joueurs) {
    const m = Jeu.media(id); const r = { bien: [], pasBien: [], total: 0, justes: 0 };
    Object.values(joueurs || {}).forEach((j) => {
      const x = j.rep && j.rep[id]; if (!x) return;
      r.total++; (x.c === 'droite' ? r.bien : r.pasBien).push(j.nom);
      if (x.c === m.bonne) r.justes++;
    });
    r.pct = r.total ? Math.round((100 * r.justes) / r.total) : null;
    return r;
  },
};
