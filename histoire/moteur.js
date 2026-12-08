// Moteur du jeu d'histoire à choix (partagé par la page équipe et l'écran admin)
window.Histoire = (function () {
  const SC = window.SCENARIO;
  const E = (s) => Util.echapper(s);
  const RACINE = 'parties-histoire';
  const NB_CHOIX = SC.nbChoix || 10;

  // Texte d'une langue avec les remplacements {URG}, {FICHE} de la version
  function txt(obj, version, lang) {
    if (!obj) return '';
    let s = obj[lang] ?? obj.fr ?? '';
    const r = (SC.remplacements && SC.remplacements[version]) || {};
    return s.replace(/\{(\w+)\}/g, (m, k) => (r[k] ? (r[k][lang] ?? r[k].fr) : m));
  }

  // HTML : français seul (France) ou hébreu + français (Israël)
  function bi(obj, version, balise = 'div') {
    if (!obj) return '';
    const fr = `<${balise} class="fr" lang="fr" dir="ltr">${E(txt(obj, version, 'fr'))}</${balise}>`;
    if (version !== 'israel' || !obj.he) return fr;
    return `<${balise} class="he" lang="he" dir="rtl">${E(txt(obj, version, 'he'))}</${balise}>` + fr;
  }

  // Situation réellement jouée (variantes selon les drapeaux)
  function resoudre(id, drapeaux) {
    const n = SC.situations[id];
    if (n && n.variantes) for (const v of n.variantes) if ((drapeaux || []).includes(v.si)) return v.aller;
    return id;
  }

  const MINUTEURS = {
    scenario: { nom: 'Selon le scénario (de 15 s à 2 min)', f: (n) => n.temps },
    long: { nom: 'Tout à 3 minutes', f: () => 180 },
    court: { nom: 'Tout à 15 secondes (stress)', f: () => 15 },
    double: { nom: 'Temps du scénario × 2', f: (n) => n.temps * 2 },
  };
  const duree = (n, reglage) => (MINUTEURS[reglage] || MINUTEURS.scenario).f(n);

  // Note sur 20 : moyenne des scores (-3..+3) ramenée sur 20
  function note20(decisions) {
    const d = decisions || [];
    if (!d.length) return null;
    const moy = d.reduce((a, x) => a + (x.s || 0), 0) / d.length;
    return Math.round(((moy + 3) / 6) * 20 * 2) / 2;
  }
  const total = (d) => (d || []).reduce((a, x) => a + (x.s || 0), 0);
  const tempsTotal = (d) => (d || []).reduce((a, x) => a + (x.ms || 0), 0);

  // Ordre d'affichage des choix mélangé, mais stable pour une équipe donnée
  function ordre(n, graine) {
    let h = 2166136261;
    for (const c of String(graine)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    const idx = n.choix.map((_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
      const j = h % (i + 1);
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    return idx;
  }

  function couleurScore(s) { return s >= 2 ? 'vert' : s <= -1 ? 'rouge' : 'orange'; }

  return { SC, RACINE, NB_CHOIX, txt, bi, resoudre, MINUTEURS, duree, note20, total, tempsTotal, ordre, couleurScore,
    chemin: (code) => `${RACINE}/${code}` };
})();
