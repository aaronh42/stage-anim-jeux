// Outils partagés par la page joueur et l'écran formateur
window.Cri = {
  // Texte [fr, he] en HTML selon la version ('fr' ou 'bi' = hébreu + français)
  tx(t, version, prefixe) {
    const E = Util.echapper;
    const [fr, he] = Array.isArray(t) ? t : [t, ''];
    const p = prefixe || ['', ''];
    const f = (p[0] ? p[0] + ' ' : '') + fr;
    if (version !== 'bi' || !he) return `<span class="fr-seul">${E(f)}</span>`;
    return `<div class="he" dir="rtl">${E((p[1] ? p[1] + ' ' : '') + he)}</div><div class="fr">${E(f)}</div>`;
  },
  // Petit libellé d'interface : français seul, ou hébreu / français
  L(fr, he, version) {
    const E = Util.echapper;
    return version === 'bi' ? `<span class="he" dir="rtl">${E(he)}</span> <span class="fr-l">· ${E(fr)}</span>` : E(fr);
  },
  // Ordre d'affichage des options, propre à chaque joueur mais stable
  ordre(n, graine) {
    let h = 0; for (const c of graine) h = (h * 31 + c.charCodeAt(0)) >>> 0;
    const a = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { h = (h * 1103515245 + 12345) >>> 0; const j = h % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  },
  // Réponses données à une question
  repondu: (r) => r !== undefined && r !== null,
  nbFaits(joueur, vague) {
    const rep = (joueur && joueur.rep) || {};
    return vague.questions.filter((q) => Cri.repondu(rep[q.id])).length;
  },
  // Choix d'un joueur sur une question « intrus » : { i: option, c: critère }
  choixDe: (r) => (r === undefined || r === null || r === '' ? null : typeof r === 'number' ? { i: r } : r),
  // 1 point pour la bonne option, 1 point de plus pour le bon critère
  points(q, r) {
    const ch = Cri.choixDe(r); if (!ch || ch.i !== q.cible) return 0;
    return q.bon ? 2 : 1 + ((q.criteres || []).includes(ch.c) ? 1 : 0);
  },
  score(joueur) {
    const rep = (joueur && joueur.rep) || {};
    return CRI.liste.reduce((s, { v, q }) => s + (v.type === 'intrus' ? Cri.points(q, rep[q.id]) : 0), 0);
  },
  scoreMax: () => CRI.liste.filter((x) => x.v.type === 'intrus').length * 2,
};
