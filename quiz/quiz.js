// Code commun à l'écran formateur (admin.html) et au plateau projeté (plateau.html).
window.Quiz = (function () {
  const RACINE = 'parties-quiz/';
  const CLE_QUESTIONS = 'quiz-questions';   // questions modifiées, gardées dans ce navigateur

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const cle = (t, n) => t + '-' + n;
  const libellePts = (p) => p + (p > 1 ? ' points' : ' point');

  function etatInitial() {
    return { equipes: [{ nom: 'Équipe 1', score: 0 }, { nom: 'Équipe 2', score: 0 }],
             tour: 0, cases: {}, actuelle: null, reponseVisible: false, verdict: null, langue: 'fr' };
  }
  // Firebase supprime les objets vides et les null : on remet les valeurs par défaut.
  function normaliser(e) {
    const d = etatInitial();
    e = Object.assign(d, e || {});
    e.cases = e.cases || {}; e.actuelle = e.actuelle || null; e.verdict = e.verdict || null;
    return e;
  }
  function questionsLocales() {
    try { const q = JSON.parse(localStorage.getItem(CLE_QUESTIONS)); if (q && q.themes && q.themes.length === 5) return q; } catch (e) {}
    return JSON.parse(JSON.stringify(window.QUESTIONS_EXEMPLE));
  }
  const fini = (e) => Object.keys(e.cases).length >= 15 && !e.actuelle;

  // Texte en français, en hébreu ou les deux, selon le réglage de langue
  function bi(e, fr, he) {
    const aHe = he && String(he).trim();
    if (e.langue === 'he' && aHe) return `<div class="he" dir="rtl">${esc(he)}</div>`;
    if (e.langue === 'both' && aHe) return `<div>${esc(fr)}</div><div class="he" dir="rtl">${esc(he)}</div>`;
    return `<div>${esc(fr)}</div>`;
  }

  function htmlScores(e, admin) {
    return `<div class="scores">${e.equipes.map((eq, i) => {
      const actif = e.tour === i && !fini(e);
      return `<div class="equipe ${actif ? 'tour' : ''}" style="color:var(--eq${i});border-color:${actif ? `var(--eq${i})` : 'transparent'}">
        <div class="nom">${esc(eq.nom)}</div>
        <div class="pts" style="color:#fff">${eq.score}</div>
        ${admin ? `<div class="ajuste"><button onclick="ajuster(${i},-1)">−1</button><button onclick="ajuster(${i},1)">+1</button>
                   <button onclick="donnerTour(${i})">C'est son tour</button></div>`
                : `<div class="ton-tour">À vous de choisir !</div>`}
      </div>`; }).join('')}</div>`;
  }

  function htmlPlateau(e, questions, cliquable) {
    let h = '<div class="plateau">';
    questions.themes.forEach((th) => { h += `<div class="theme">${bi(e, th.titre, th.titre_he)}</div>`; });
    for (let n = 0; n < 3; n++) {
      questions.themes.forEach((th, t) => {
        const c = e.cases[cle(t, n)];
        if (c) {
          const nom = esc(e.equipes[c.equipe].nom);
          h += `<div class="case jouee" style="${c.bon ? `background:color-mix(in srgb, var(--eq${c.equipe}) 35%, #16213f)` : ''}">
                 ${n + 1}<div class="marque">${c.bon ? '✓ ' + nom : '✗ ' + nom}</div></div>`;
        } else {
          h += `<div class="case" ${cliquable ? `onclick="choisirCase(${t},${n})"` : ''}>${n + 1}</div>`;
        }
      });
    }
    return h + '</div>';
  }

  return { RACINE, CLE_QUESTIONS, esc, cle, libellePts, etatInitial, normaliser, questionsLocales, fini, bi, htmlScores, htmlPlateau };
})();
