// =====================================================================
//  SCÉNARIO « Une journée au camp » (v4, 25 choix) — jeu d'histoire à choix
//
//  Chaque partie = exactement 25 choix, quel que soit le chemin.
//  Au 3e choix, l'histoire se sépare en deux parcours très différents :
//    - parcours « terrain » : construction, acti sans responsable, téléphone,
//      terrain vide, fugue, confidence, coucher
//    - parcours « intendance » : périmés, frigo en panne, commande décalée,
//      feu de poêle, brûlure, Zadeck en larmes, terrain vide la nuit
//  et à l'intérieur de chaque parcours, certains choix changent encore la suite.
//
//  Pour chaque situation :
//    temps : secondes pour choisir (15 = sous pression)
//    choix : t (texte), s (score de -3 à +3), pourquoi (explication du débrief),
//            suite (situation suivante), drapeau (retenu pour plus tard),
//            puis (ce qui se passe ensuite, montré au début de la situation suivante)
//    variantes : si une équipe porte un « drapeau », elle voit une autre situation
//    surTemps : ce qui se passe si l'équipe ne choisit pas à temps (-2 points)
//  Textes : fr = français, he = hébreu (version Israël, bilingue).
//  {URG} = numéro d'urgence, {FICHE} = fiche sanitaire, {SOIN} = assistant sanitaire.
//  ⚠ Hébreu écrit par Claude : à faire relire par un locuteur natif.
// =====================================================================
window.SCENARIO = {
  id: 'camp-v4',
  nbChoix: 25,
  titre: { fr: `Une journée au camp`, he: `יום אחד במחנה` },
  remplacements: {
    france: {
      URG: { fr: `le 15 (SAMU) ou le 112` },
      FICHE: { fr: `fiche sanitaire` },
      SOIN: { fr: `l'assistant sanitaire` },
    },
    israel: {
      URG: { fr: `le 101 (Magen David Adom)`, he: `101 (מד״א)` },
      FICHE: { fr: `fiche santé`, he: `טופס הצהרת בריאות` },
      SOIN: { fr: `le secouriste du camp`, he: `החובש של המחנה` },
    },
  },
  contexte: {
    fr: `Camp d'été, 2e jour. Tu es anim 2. Avec Yonathan (anim 1, sa première année), tu t'occupes d'une équipe de 12 enfants de 9 à 12 ans, aidés de deux Zadeck : Eden (15 ans) et Raphaël (14 ans). Le chef de camp s'appelle Dan. Noa, anim 3, est la plus ancienne de l'équipe d'animation. Attention : cette fois, plusieurs réponses peuvent sembler bonnes. Cherchez la meilleure.`,
    he: `מחנה קיץ, היום השני. אתה anim 2. יחד עם יונתן (anim 1, השנה הראשונה שלו) אתה אחראי על קבוצה של 12 ילדים בני 9 עד 12, בעזרת שני Zadeck: עדן (בת 15) ורפאל (בן 14). ראש המחנה הוא דן. נועה, anim 3, היא הוותיקה ביותר בצוות. שימו לב: הפעם כמה תשובות יכולות להיראות נכונות. חפשו את הטובה ביותר.`,
  },
  debut: 'reveil',

  situations: {
    // =============================================================== 1
    tfila: {
      titre: { fr: `La tfila`, he: `התפילה` },
      temps: 60,
      texte: {
        fr: `Tfila du matin. Au fond, Yonathan (anim 1) chuchote avec Ilan, 10 ans : il lui raconte sa soirée d'hier. Ilan rigole, deux autres enfants se retournent.`,
        he: `תפילת שחרית. מאחור, יונתן (anim 1) לוחש עם אילן, בן 10: הוא מספר לו על הערב של אתמול. אילן צוחק, ושני ילדים אחרים מסתובבים.`,
      },
      choix: [
        { t: { fr: `T'asseoir près d'eux sans un mot, et lui parler après.`, he: `לשבת לידם בלי מילה, ולדבר איתו אחר כך.` },
          s: 3, suite: 'maman',
          pourquoi: { fr: `Une présence silencieuse arrête tout de suite le mauvais exemple, sans recadrer l'anim devant les enfants. Le fond se règle en privé.`, he: `נוכחות שקטה עוצרת מיד את הדוגמה הרעה, בלי להעיר למדריך מול הילדים. את העיקר מסדרים בפרטיות.` } },
        { t: { fr: `Attendre la fin de la tfila et en parler à Yonathan, seul à seul.`, he: `לחכות לסוף התפילה ולדבר עם יונתן, ביחידות.` },
          s: 2, suite: 'maman',
          pourquoi: { fr: `Bien pour le privé, mais pendant ce temps le mauvais exemple continue devant tout le monde.`, he: `טוב שזה בפרטיות, אבל בינתיים הדוגמה הרעה ממשיכה מול כולם.` } },
        { t: { fr: `Le signaler à Noa : c'est l'anim 3, c'est à elle de recadrer les anim 1.`, he: `לדווח לנועה: היא anim 3, זה התפקיד שלה להעיר למדריכי anim 1.` },
          s: 0, suite: 'maman',
          pourquoi: { fr: `Piège : la hiérarchie existe, mais un petit recadrage entre collègues n'a pas besoin de remonter. Et rien ne change pendant la tfila.`, he: `מלכודת: יש היררכיה, אבל הערה קטנה בין עמיתים לא צריכה לעלות למעלה. ובזמן התפילה שום דבר לא משתנה.` } },
        { t: { fr: `Lui faire « chut ! » assez fort pour qu'il comprenne.`, he: `לעשות לו ״ששש!״ חזק מספיק כדי שיבין.` },
          s: -2, suite: 'boude',
          pourquoi: { fr: `On recadre un anim devant tous les enfants, en pleine tfila. Conséquence immédiate.`, he: `מעירים למדריך מול כל הילדים, באמצע התפילה. ההשלכה מיידית.` } },
      ],
      surTemps: { suite: 'maman' },
    },

    // =============================================================== 2
    maman: {
      titre: { fr: `« Je veux ma maman »`, he: `״אני רוצה את אמא״` },
      temps: 90,
      texte: {
        fr: `Après la tfila, Ilan reste assis et se met à pleurer : « Je veux ma maman. Je veux l'appeler maintenant. » C'est son 2e jour de camp. L'activité commence dans 5 minutes.`,
        he: `אחרי התפילה אילן נשאר לשבת ומתחיל לבכות: ״אני רוצה את אמא. אני רוצה להתקשר אליה עכשיו.״ זה היום השני שלו במחנה. הפעילות מתחילה בעוד 5 דקות.`,
      },
      choix: [
        { t: { fr: `Lui proposer d'écrire une lettre à sa maman pendant le temps calme.`, he: `להציע לו לכתוב מכתב לאמא בזמן המנוחה.` },
          s: 1, suite: 'petitdej',
          pourquoi: { fr: `Bonne idée, mais seule elle repousse le problème : il faut d'abord accueillir le chagrin maintenant.`, he: `רעיון טוב, אבל לבד הוא רק דוחה את הבעיה: צריך קודם לקבל את העצב עכשיו.` } },
        { t: { fr: `Rester quelques minutes avec lui, lui dire que c'est normal, puis lui confier un rôle dans l'activité.`, he: `להישאר איתו כמה דקות, להגיד לו שזה נורמלי, ואז לתת לו תפקיד בפעילות.` },
          s: 3, suite: 'petitdej',
          pourquoi: { fr: `Accueillir l'émotion sans la nourrir, puis occuper. Le 2e jour, c'est le pic du mal du pays. Si ça dure, on en parle au chef de camp.`, he: `לקבל את הרגש בלי להגדיל אותו, ואז להעסיק. היום השני הוא שיא הגעגועים. אם זה נמשך, מדברים עם ראש המחנה.` } },
        { t: { fr: `Aller voir Dan pour qu'il l'autorise exceptionnellement à appeler sa mère quelques minutes, pour le rassurer.`, he: `ללכת לדן כדי שירשה לו באופן חריג להתקשר לאמא כמה דקות, כדי להרגיע אותו.` },
          s: 0, suite: 'petitdej',
          pourquoi: { fr: `Piège : ça respecte la règle, mais un appel le 2e jour réveille souvent le manque et inquiète les parents. On essaie d'abord d'accompagner.`, he: `מלכודת: זה מכבד את הכלל, אבל שיחה ביום השני לרוב מגבירה את הגעגועים ומדאיגה את ההורים. קודם מנסים ללוות אותו.` } },
        { t: { fr: `Lui dire qu'il est grand maintenant, et l'emmener à l'activité.`, he: `להגיד לו שהוא כבר גדול, ולקחת אותו לפעילות.` },
          s: -2, suite: 'petitdej',
          pourquoi: { fr: `On nie ce qu'il ressent. Il se taira, mais le chagrin reviendra le soir, plus fort.`, he: `מתעלמים ממה שהוא מרגיש. הוא ישתוק, אבל העצב יחזור בערב, חזק יותר.` } },
      ],
      surTemps: { suite: 'petitdej' },
    },

    boude: {
      titre: { fr: `Yonathan est vexé`, he: `יונתן נעלב` },
      temps: 60,
      texte: {
        fr: `Après ton « chut », Yonathan te dit devant l'équipe : « Tu ne me parles pas comme ça devant les enfants. » Puis il refuse d'animer l'activité du matin.`,
        he: `אחרי ה״ששש״ שלך, יונתן אומר לך מול הקבוצה: ״אל תדבר אליי ככה מול הילדים.״ ואז הוא מסרב להדריך את פעילות הבוקר.`,
      },
      choix: [
        { t: { fr: `Lui répondre que c'est lui qui donnait le mauvais exemple.`, he: `לענות לו שהוא זה שנתן דוגמה רעה.` },
          s: -1, suite: 'petitdej',
          pourquoi: { fr: `Piège : c'est vrai, mais vous vous disputez devant les enfants. Deux fautes ne font pas une raison.`, he: `מלכודת: זה נכון, אבל אתם רבים מול הילדים. שתי טעויות לא עושות צדק.` } },
        { t: { fr: `Lancer l'activité sans lui, et lui en parler ce soir.`, he: `להתחיל את הפעילות בלעדיו, ולדבר איתו בערב.` },
          s: 1, suite: 'petitdej',
          pourquoi: { fr: `L'équipe tourne, mais le conflit va empoisonner la journée. Mieux vaut le régler vite, en privé.`, he: `הקבוצה ממשיכה, אבל הסכסוך ירעיל את כל היום. עדיף לפתור מהר, בפרטיות.` } },
        { t: { fr: `« Tu as raison, on en parle après. » Et lancer l'activité.`, he: `״אתה צודק, נדבר אחר כך.״ ולהתחיל את הפעילות.` },
          s: 3, suite: 'petitdej',
          pourquoi: { fr: `Il a raison sur la forme. Reconnaître son erreur désamorce tout ; le fond (la tfila) se traite en privé.`, he: `הוא צודק בצורה. להודות בטעות מרגיע הכול; את העיקר (התפילה) מסדרים בפרטיות.` } },
        { t: { fr: `Aller chercher Noa pour qu'elle arbitre.`, he: `ללכת להביא את נועה שתכריע.` },
          s: 0, suite: 'petitdej',
          pourquoi: { fr: `Possible si le conflit dure, mais pas avant d'avoir essayé de vous parler à deux.`, he: `אפשרי אם הסכסוך נמשך, אבל לא לפני שניסיתם לדבר ביניכם.` } },
      ],
      surTemps: { suite: 'petitdej' },
    },

    // =============================================================== 3 (le parcours se sépare)
    renfort: {
      titre: { fr: `Dan a besoin de toi`, he: `דן צריך אותך` },
      temps: 60,
      texte: {
        fr: `Dan, le chef de camp, t'appelle : « Avi est malade, j'ai besoin de toi à l'intendance toute la matinée. » Mais ton équipe a l'atelier construction (marteaux, clous), et Yonathan est en 1re année.`,
        he: `דן, ראש המחנה, קורא לך: ״אבי חולה, אני צריך אותך במשק כל הבוקר.״ אבל לקבוצה שלך יש סדנת בנייה (פטישים, מסמרים), ויונתן בשנה הראשונה שלו.`,
      },
      choix: [
        { t: { fr: `Accepter tout de suite : Dan sait ce qu'il fait.`, he: `להסכים מיד: דן יודע מה הוא עושה.` },
          s: 0, suite: 'perimes', drapeau: 'intendance',
          pourquoi: { fr: `Piège : obéir, oui, mais Dan ne sait peut-être pas que l'atelier est risqué. Une info de sécurité se remonte.`, he: `מלכודת: לציית, כן, אבל אולי דן לא יודע שהסדנה מסוכנת. מידע בטיחותי מעבירים למעלה.` } },
        { t: { fr: `Lui dire, en privé, que l'atelier est risqué avec un anim 1 seul, et lui demander s'il peut envoyer quelqu'un d'autre.`, he: `להגיד לו, בפרטיות, שהסדנה מסוכנת עם anim 1 לבד, ולשאול אם הוא יכול לשלוח מישהו אחר.` },
          s: 2, suite: 'construction', drapeau: 'terrain',
          pourquoi: { fr: `Signaler un risque au chef de camp, c'est ton rôle. Dan préfère te garder sur le terrain. Mais attention : c'est lui qui tranche.`, he: `להתריע על סיכון לראש המחנה זה התפקיד שלך. דן מעדיף להשאיר אותך בשטח. אבל שימו לב: הוא מחליט.` } },
        { t: { fr: `Accepter, briefer Yonathan sur la sécurité de l'atelier, et demander à Dan qu'un anim passe le voir.`, he: `להסכים, לתדרך את יונתן על בטיחות הסדנה, ולבקש מדן שמדריך יעבור לבדוק אותו.` },
          s: 3, suite: 'perimes', drapeau: 'intendance',
          pourquoi: { fr: `On répond au chef de camp et on sécurise ce qu'on laisse derrière soi. Les deux besoins sont couverts.`, he: `עונים לראש המחנה ומאבטחים את מה שמשאירים מאחור. שני הצרכים מכוסים.` } },
        { t: { fr: `Refuser : ton équipe passe avant.`, he: `לסרב: הקבוצה שלך קודמת.` },
          s: -1, suite: 'construction', drapeau: 'terrain',
          pourquoi: { fr: `On ne refuse pas une demande du chef de camp ; on la discute en apportant des faits.`, he: `לא מסרבים לבקשה של ראש המחנה; דנים בה עם עובדות.` } },
      ],
      surTemps: { suite: 'construction', drapeau: 'terrain' },
    },

    // ######################### PARCOURS TERRAIN #########################
    // =============================================================== 4T  ⏱
    construction: {
      titre: { fr: `Le clou`, he: `המסמר` },
      temps: 15,
      texte: {
        fr: `Atelier construction. Elie, 11 ans, s'est planté un clou dans la paume en tapant au marteau. Le clou est sorti. Ça saigne bien, il pleure, mais il bouge ses doigts.`,
        he: `סדנת בנייה. אלי, בן 11, תקע לעצמו מסמר בכף היד כשדפק בפטיש. המסמר יצא. זה מדמם לא מעט, הוא בוכה, אבל הוא מזיז את האצבעות.`,
      },
      choix: [
        { t: { fr: `Laver la plaie tout de suite à l'eau et au savon, puis un pansement.`, he: `לשטוף מיד את הפצע במים וסבון, ואז פלסטר.` },
          s: 1, suite: 'plaie',
          pourquoi: { fr: `Laver est utile, mais on arrête d'abord le saignement. Et une plaie par clou doit être vue par {SOIN} (tétanos).`, he: `לשטוף זה מועיל, אבל קודם עוצרים את הדימום. ופצע ממסמר צריך להיבדק אצל {SOIN} (טטנוס).` } },
        { t: { fr: `Comprimer avec une compresse propre, puis l'emmener à {SOIN}.`, he: `ללחוץ עם תחבושת נקייה, ואז לקחת אותו ל{SOIN}.` },
          s: 3, suite: 'acti',
          pourquoi: { fr: `Plaie par clou : comprimer, puis faire voir. {SOIN} nettoie et vérifie le vaccin antitétanique sur la {FICHE}.`, he: `פצע ממסמר: ללחוץ, ואז להראות. {SOIN} מנקה ובודק את חיסון הטטנוס ב{FICHE}.` } },
        { t: { fr: `Désinfecter, pansement, et le renvoyer à l'atelier : il bouge ses doigts, c'est superficiel.`, he: `לחטא, פלסטר, ולהחזיר אותו לסדנה: הוא מזיז את האצבעות, זה שטחי.` },
          s: -1, suite: 'plaie',
          pourquoi: { fr: `Piège : il bouge ses doigts, mais un clou peut infecter en profondeur. Ça se fait toujours voir.`, he: `מלכודת: הוא מזיז את האצבעות, אבל מסמר יכול לגרום לזיהום עמוק. תמיד מראים את זה.` } },
        { t: { fr: `Appeler {URG}.`, he: `להתקשר ל{URG}.` },
          s: 0, suite: 'acti', puis: { fr: `Les secours regardent la plaie au téléphone et te disent de la faire voir à {SOIN}.`, he: `צוות החירום שומע את התיאור בטלפון ואומר לך להראות את הפצע ל{SOIN}.` },
          pourquoi: { fr: `Disproportionné : il bouge ses doigts et le saignement se maîtrise. Les secours, c'est quand c'est grave.`, he: `מוגזם: הוא מזיז את האצבעות ואפשר לשלוט בדימום. חירום זה כשזה חמור.` } },
      ],
      surTemps: { suite: 'plaie' },
    },

    // =============================================================== 5T (2 possibilités)
    acti: {
      titre: { fr: `L'acti sans responsable`, he: `פעילות בלי אחראי` },
      temps: 30,
      texte: {
        fr: `Le grand jeu suivant devait être lancé par Myriam, la responsable de l'acti. Elle n'est pas là, personne ne sait où elle est, et personne ne connaît la suite. Les enfants commencent à s'éparpiller.`,
        he: `את המשחק הגדול הבא הייתה אמורה להתחיל מרים, האחראית על הפעילות. היא לא כאן, אף אחד לא יודע איפה היא, ואף אחד לא יודע מה ההמשך. הילדים מתחילים להתפזר.`,
      },
      choix: [
        { t: { fr: `Lancer un jeu que tu connais par cœur, et envoyer un Zadeck chercher Myriam.`, he: `להתחיל משחק שאתה מכיר בעל פה, ולשלוח Zadeck לחפש את מרים.` },
          s: 2, suite: 'chaleur',
          pourquoi: { fr: `Bien : les enfants sont occupés tout de suite. Mais Dan doit savoir qu'un responsable d'acti a disparu, Myriam est peut-être en difficulté.`, he: `טוב: הילדים מועסקים מיד. אבל דן צריך לדעת שאחראית פעילות נעלמה, אולי מרים בבעיה.` } },
        { t: { fr: `Trouver la fiche d'acti de Myriam dans le marabout et lancer son grand jeu comme prévu, pour ne pas changer le programme.`, he: `למצוא את דף הפעילות של מרים באוהל הצוות ולהתחיל את המשחק שלה כמתוכנן, כדי לא לשנות את התוכנית.` },
          s: 0, suite: 'chaleur',
          pourquoi: { fr: `Piège : débrouillard, mais sans connaître les règles ni le matériel, le jeu sera mal cadré. Et personne ne cherche Myriam.`, he: `מלכודת: יוזמה, אבל בלי להכיר את החוקים והציוד, המשחק יהיה לא מאורגן. ואף אחד לא מחפש את מרים.` } },
        { t: { fr: `Lancer un jeu connu, et appeler Dan pour lui dire que Myriam n'est pas là.`, he: `להתחיל משחק מוכר, ולהתקשר לדן כדי לספר שמרים לא כאן.` },
          s: 3, suite: 'chaleur',
          pourquoi: { fr: `Le mieux : on occupe les enfants et on remonte l'info au chef de camp, qui retrouve Myriam et décide de la suite.`, he: `הכי טוב: מעסיקים את הילדים ומעבירים את המידע לראש המחנה, שימצא את מרים ויחליט על ההמשך.` } },
        { t: { fr: `Laisser les enfants jouer librement en attendant Myriam.`, he: `לתת לילדים לשחק חופשי עד שמרים תגיע.` },
          s: -2, suite: 'chaleur',
          pourquoi: { fr: `Un groupe sans cadre, c'est là qu'arrivent les accidents et les conflits.`, he: `קבוצה בלי מסגרת, שם קורות התאונות והמריבות.` } },
      ],
      surTemps: { suite: 'chaleur' },
    },

    plaie: {
      titre: { fr: `La main d'Elie`, he: `היד של אלי` },
      temps: 45,
      texte: {
        fr: `Une heure plus tard, la main d'Elie est rouge et chaude autour de la plaie. Il a mal. {SOIN} n'a pas été prévenu de la blessure.`,
        he: `שעה אחר כך, היד של אלי אדומה וחמה סביב הפצע. כואב לו. {SOIN} לא עודכן על הפציעה.`,
      },
      choix: [
        { t: { fr: `Remettre un pansement propre, lui donner de l'eau, et surveiller l'évolution jusqu'au soir avant de décider.`, he: `לשים פלסטר נקי, לתת לו מים, ולעקוב אחרי המצב עד הערב לפני שמחליטים.` },
          s: 0, suite: 'chaleur',
          pourquoi: { fr: `Surveiller ne suffit plus : une plaie rouge et chaude doit être montrée tout de suite.`, he: `להשגיח כבר לא מספיק: פצע אדום וחם צריך להראות מיד.` } },
        { t: { fr: `L'emmener à {SOIN} et raconter exactement ce qui s'est passé et ce que tu as fait.`, he: `לקחת אותו ל{SOIN} ולספר בדיוק מה קרה ומה עשית.` },
          s: 3, suite: 'chaleur',
          pourquoi: { fr: `On rattrape : on transmet tout, précisément, même ses propres erreurs. La rougeur chaude peut être un début d'infection.`, he: `מתקנים: מעבירים הכול, בדיוק, גם את הטעויות שלך. אדמומיות חמה יכולה להיות תחילת זיהום.` } },
        { t: { fr: `Appeler ses parents pour savoir s'il est vacciné contre le tétanos.`, he: `להתקשר להורים שלו כדי לדעת אם הוא מחוסן נגד טטנוס.` },
          s: -1, suite: 'chaleur',
          pourquoi: { fr: `Piège : bonne question, mais la réponse est sur la {FICHE}, et ce n'est pas à l'anim d'appeler les parents.`, he: `מלכודת: שאלה טובה, אבל התשובה כתובה ב{FICHE}, ולא המדריך מתקשר להורים.` } },
      ],
      surTemps: { suite: 'chaleur' },
    },

    // =============================================================== 6T
    telephone: {
      titre: { fr: `Le téléphone caché`, he: `הטלפון המוסתר` },
      temps: 45,
      texte: {
        fr: `Temps libre. Tamar, 12 ans, est cachée derrière une tente avec un téléphone. Les téléphones sont interdits et ramassés depuis le 1er jour. Elle te voit : « S'il te plaît, c'est juste pour parler à ma sœur. »`,
        he: `זמן חופשי. תמר, בת 12, מתחבאת מאחורי אוהל עם טלפון. טלפונים אסורים ונאספו כבר ביום הראשון. היא רואה אותך: ״בבקשה, זה רק כדי לדבר עם אחותי.״`,
      },
      choix: [
        { t: { fr: `Lui demander le téléphone et lui dire que tu le remets à Dan.`, he: `לבקש ממנה את הטלפון ולהגיד לה שאתה מעביר אותו לדן.` },
          s: 2, suite: 'terrainvide',
          pourquoi: { fr: `La règle est appliquée sans humiliation. Mais on passe à côté de la question : pourquoi a-t-elle besoin de parler à sa sœur ?`, he: `הכלל נאכף בלי השפלה. אבל מפספסים את השאלה: למה היא צריכה לדבר עם אחותה?` } },
        { t: { fr: `La laisser finir son appel, puis lui prendre le téléphone.`, he: `לתת לה לסיים את השיחה, ואז לקחת את הטלפון.` },
          s: -1, suite: 'terrainvide',
          pourquoi: { fr: `Piège : ça paraît compréhensif, mais tu valides l'infraction, et tu ne sais pas avec qui elle parle.`, he: `מלכודת: זה נראה מבין, אבל אתה מאשר את ההפרה, ואתה לא יודע עם מי היא מדברת.` } },
        { t: { fr: `Prendre le téléphone, l'écouter sur sa sœur, puis tout dire à Dan.`, he: `לקחת את הטלפון, להקשיב לה על אחותה, ואז לספר הכול לדן.` },
          s: 3, suite: 'terrainvide',
          pourquoi: { fr: `Règle appliquée ET enfant écoutée. Un enfant qui cache un téléphone a parfois un vrai souci à la maison.`, he: `הכלל נאכף והילדה נשמעת. ילד שמסתיר טלפון לפעמים יש לו בעיה אמיתית בבית.` } },
        { t: { fr: `Prendre le téléphone et regarder à qui elle écrivait.`, he: `לקחת את הטלפון ולבדוק למי היא כתבה.` },
          s: -2, suite: 'terrainvide',
          pourquoi: { fr: `On ne fouille pas le téléphone d'un enfant : c'est sa vie privée. Le chef de camp gère avec les parents.`, he: `לא מחטטים בטלפון של ילד: זו הפרטיות שלו. ראש המחנה מטפל מול ההורים.` } },
      ],
      surTemps: { suite: 'terrainvide' },
    },

    // =============================================================== 7T
    terrainvide: {
      titre: { fr: `Personne sur le terrain`, he: `אף אחד בשטח` },
      temps: 30,
      texte: {
        fr: `11 h 45. Tu reviens sur le terrain : aucun anim. Les 40 enfants du camp sont seuls avec quelques Zadeck. Tous les anims sont au marabout, en pause café.`,
        he: `11:45. אתה חוזר לשטח: אין אף מדריך. 40 הילדים של המחנה לבד עם כמה Zadeck. כל המדריכים באוהל הצוות (marabout), בהפסקת קפה.`,
      },
      choix: [
        { t: { fr: `Aller au marabout dire aux anims de sortir.`, he: `ללכת לאוהל הצוות ולהגיד למדריכים לצאת.` },
          s: 1, suite: 'copine',
          pourquoi: { fr: `Piège : le message passe, mais pendant ce temps, il n'y a toujours aucun adulte sur le terrain.`, he: `מלכודת: המסר עובר, אבל בינתיים עדיין אין אף מבוגר בשטח.` } },
        { t: { fr: `Rester sur le terrain, et en parler à la réunion d'anims de ce soir.`, he: `להישאר בשטח, ולדבר על זה בישיבת הצוות בערב.` },
          s: 1, suite: 'copine',
          pourquoi: { fr: `La surveillance est assurée, mais tu es seul pour 40 enfants : il faut du renfort maintenant, ET en reparler le soir.`, he: `יש השגחה, אבל אתה לבד עם 40 ילדים: צריך תגבורת עכשיו, וגם לדבר על זה בערב.` } },
        { t: { fr: `Rester sur le terrain et envoyer un Zadeck chercher deux anims au marabout.`, he: `להישאר בשטח ולשלוח Zadeck לקרוא לשני מדריכים מאוהל הצוות.` },
          s: 3, suite: 'copine',
          pourquoi: { fr: `On ne laisse jamais les enfants sans adulte pour aller chercher les autres. Le Zadeck sert de messager.`, he: `אף פעם לא משאירים ילדים בלי מבוגר כדי ללכת לקרוא לאחרים. ה-Zadeck משמש שליח.` } },
        { t: { fr: `Appeler Dan pour qu'il aille les chercher.`, he: `להתקשר לדן שילך לקרוא להם.` },
          s: 0, suite: 'copine',
          pourquoi: { fr: `On charge le chef de camp d'un problème qu'on peut régler entre anims.`, he: `מעמיסים על ראש המחנה בעיה שאפשר לפתור בין המדריכים.` } },
      ],
      surTemps: { suite: 'copine' },
    },

    // ######################### PARCOURS INTENDANCE #########################
    // =============================================================== 4I
    perimes: {
      titre: { fr: `Les dates dépassées`, he: `התאריכים שעברו` },
      temps: 60,
      texte: {
        fr: `Inventaire de l'intendance. Tu trouves 40 yaourts dont la date limite (DLC) était hier, et de la viande hachée dont la DLC est aujourd'hui. Midi, c'est boulettes, et il n'y a rien d'autre.`,
        he: `ספירת מלאי במשק. אתה מוצא 40 יוגורטים שתאריך התפוגה שלהם היה אתמול, ובשר טחון שתאריך התפוגה שלו היום. בצהריים יש קציצות, ואין שום דבר אחר.`,
      },
      choix: [
        { t: { fr: `Tout jeter par sécurité, et faire des pâtes à la place.`, he: `לזרוק הכול ליתר ביטחון, ולהכין פסטה במקום.` },
          s: 1, suite: 'frigo',
          pourquoi: { fr: `Prudent, mais la viande était consommable aujourd'hui : gaspillage et menu changé sans raison.`, he: `זהיר, אבל הבשר היה ראוי לאכילה היום: בזבוז ושינוי תפריט בלי סיבה.` } },
        { t: { fr: `Garder les yaourts : un jour de dépassement sur un produit gardé au frais, ce n'est rien, et ça évite de gaspiller.`, he: `להשאיר את היוגורטים: יום אחד אחרי התאריך במוצר שנשמר בקירור זה כלום, וככה לא מבזבזים.` },
          s: -2, suite: 'frigo',
          pourquoi: { fr: `Piège : pour les produits secs (« à consommer de préférence ») c'est vrai, mais un yaourt a une date LIMITE. Avec des enfants, on ne prend pas ce risque.`, he: `מלכודת: למוצרים יבשים (״מומלץ לצריכה עד״) זה נכון, אבל ליוגורט יש תאריך תפוגה. עם ילדים לא לוקחים את הסיכון.` } },
        { t: { fr: `Jeter les yaourts, cuisiner la viande aujourd'hui bien cuite, et prévenir Dan.`, he: `לזרוק את היוגורטים, לבשל את הבשר היום היטב, ולעדכן את דן.` },
          s: 3, suite: 'frigo',
          pourquoi: { fr: `Date limite dépassée : on jette. Viande du jour : on la cuisine aujourd'hui si elle est restée au froid. Et on prévient pour revoir les stocks.`, he: `תאריך תפוגה עבר: זורקים. בשר של היום: מבשלים אותו היום אם הוא נשמר בקירור. ומעדכנים כדי לבדוק את המלאי.` } },
        { t: { fr: `Demander à Dan avant de toucher à quoi que ce soit.`, he: `לשאול את דן לפני שנוגעים במשהו.` },
          s: 0, suite: 'frigo',
          pourquoi: { fr: `Pas faux, mais la règle est connue : tu peux trancher et informer ensuite.`, he: `לא טעות, אבל הכלל ידוע: אתה יכול להחליט ולעדכן אחר כך.` } },
      ],
      surTemps: { suite: 'frigo' },
    },

    // =============================================================== 5I
    frigo: {
      titre: { fr: `Le frigo en panne`, he: `המקרר המקולקל` },
      temps: 30,
      texte: {
        fr: `Le frigo de la cuisine affiche 12 °C au lieu de 4. Dedans : le poulet de ce soir, du lait, des fromages. Personne ne sait depuis quand il est en panne.`,
        he: `המקרר במטבח מראה 12 מעלות במקום 4. בפנים: העוף של הערב, חלב, גבינות. אף אחד לא יודע ממתי הוא מקולקל.`,
      },
      choix: [
        { t: { fr: `Tout transférer immédiatement dans le frigo de l'infirmerie pour garder le froid, et prévenir Dan de la panne.`, he: `להעביר מיד הכול למקרר של המרפאה כדי לשמור על הקור, ולעדכן את דן על התקלה.` },
          s: 1, suite: 'colis',
          pourquoi: { fr: `Bon réflexe de froid, mais sans savoir depuis quand il chauffe, le poulet et le lait ne doivent pas être servis : on les écarte.`, he: `תגובה טובה, אבל בלי לדעת ממתי הוא חם, אסור להגיש את העוף והחלב: מפרידים אותם.` } },
        { t: { fr: `Mettre le thermostat au maximum et revérifier dans une heure.`, he: `להעלות את התרמוסטט למקסימום ולבדוק שוב בעוד שעה.` },
          s: -1, suite: 'colis',
          pourquoi: { fr: `Piège : réparer le frigo ne rend pas les aliments sains. Ce qui a chauffé reste douteux.`, he: `מלכודת: לתקן את המקרר לא הופך את האוכל לבטוח. מה שהתחמם נשאר בספק.` } },
        { t: { fr: `Écarter viande et laitages, sauver le reste dans un autre frigo, noter la température et prévenir Dan.`, he: `להפריד בשר ומוצרי חלב, להציל את השאר במקרר אחר, לרשום את הטמפרטורה ולעדכן את דן.` },
          s: 3, suite: 'colis',
          pourquoi: { fr: `On écarte le sensible (viande, lait), on sauve le reste, on garde une trace écrite et on prévient.`, he: `מפרידים את הרגיש (בשר, חלב), מצילים את השאר, רושמים ומעדכנים.` } },
        { t: { fr: `Tout jeter immédiatement.`, he: `לזרוק הכול מיד.` },
          s: 0, suite: 'colis',
          pourquoi: { fr: `Trop radical : une partie se sauve. Et Dan doit être prévenu avant qu'on jette, pour le menu et le fournisseur.`, he: `קיצוני מדי: חלק אפשר להציל. ודן צריך לדעת לפני שזורקים, בשביל התפריט והספק.` } },
      ],
      surTemps: { suite: 'colis' },
    },

    // =============================================================== 6I
    commande: {
      titre: { fr: `La commande décalée`, he: `ההזמנה שנדחתה` },
      temps: 45,
      texte: {
        fr: `Le téléphone de la cuisine sonne : le fournisseur annonce que la grosse commande de demain (pain, viande, fruits) est décalée de 3 jours. Dan est parti en ville pour 2 heures.`,
        he: `הטלפון במטבח מצלצל: הספק מודיע שההזמנה הגדולה של מחר (לחם, בשר, פירות) נדחתה ב-3 ימים. דן נסע לעיר לשעתיים.`,
      },
      choix: [
        { t: { fr: `Négocier toi-même une livraison partielle plus tôt avec le fournisseur.`, he: `לנהל בעצמך משא ומתן עם הספק על משלוח חלקי מוקדם יותר.` },
          s: 1, suite: 'feu',
          pourquoi: { fr: `Piège : débrouillard, mais tu engages le camp sans l'accord du chef de camp, qui gère les fournisseurs.`, he: `מלכודת: יוזמה, אבל אתה מתחייב בשם המחנה בלי אישור של ראש המחנה, שמטפל בספקים.` } },
        { t: { fr: `Attendre le retour de Dan pour lui annoncer, il ne peut rien faire de la ville.`, he: `לחכות שדן יחזור כדי לספר לו, הוא לא יכול לעשות כלום מהעיר.` },
          s: -1, suite: 'feu',
          pourquoi: { fr: `Au contraire : en ville, il peut acheter de quoi tenir. L'info doit partir tout de suite.`, he: `להפך: בעיר הוא יכול לקנות מה שצריך. המידע צריך לעבור מיד.` } },
        { t: { fr: `Noter le message par écrit, appeler Dan tout de suite et lui préparer l'inventaire de ce qu'il reste.`, he: `לרשום את ההודעה, להתקשר לדן מיד ולהכין לו את המלאי של מה שנשאר.` },
          s: 3, suite: 'feu',
          pourquoi: { fr: `Tu transmets vite et précisément, et tu donnes à Dan de quoi décider (et acheter en ville).`, he: `אתה מעביר מהר ובדיוק, ונותן לדן את מה שצריך כדי להחליט (ולקנות בעיר).` } },
        { t: { fr: `Prendre la caisse du camp et aller au supermarché le plus proche acheter de quoi tenir 3 jours, avant que ça ferme.`, he: `לקחת את הקופה של המחנה וללכת לסופר הקרוב לקנות מה שצריך ל-3 ימים, לפני שהוא נסגר.` },
          s: -2, suite: 'feu',
          pourquoi: { fr: `Tu quittes ton poste et tu dépenses l'argent du camp sans accord.`, he: `אתה עוזב את התפקיד ומוציא כסף של המחנה בלי אישור.` } },
      ],
      surTemps: { suite: 'feu' },
    },

    // =============================================================== 7I  ⏱
    feu: {
      titre: { fr: `La poêle prend feu`, he: `המחבת עולה באש` },
      temps: 15,
      texte: {
        fr: `Préparation du repas. Une grande poêle d'huile prend feu sur le gaz. Les flammes montent d'un coup. Deux Zadeck sont dans la cuisine.`,
        he: `הכנת הארוחה. מחבת גדולה עם שמן עולה באש על הגז. הלהבות עולות בבת אחת. שני Zadeck נמצאים במטבח.`,
      },
      choix: [
        { t: { fr: `Faire sortir tout le monde et prendre l'extincteur.`, he: `להוציא את כולם ולקחת את המטף.` },
          s: 1, suite: 'copine',
          pourquoi: { fr: `Sortir les jeunes, oui. Mais un extincteur à eau aggraverait tout, et le gaz est toujours ouvert. Couper, puis étouffer.`, he: `להוציא את הצעירים, כן. אבל מטף מים יחמיר הכול, והגז עדיין פתוח. לסגור, ואז לחנוק.` } },
        { t: { fr: `Jeter de l'eau dessus.`, he: `לשפוך עליה מים.` },
          s: -3, suite: 'copine', puis: { fr: `Une boule de feu jaillit. Personne n'est touché, mais la hotte a brûlé.`, he: `כדור אש מתפרץ. אף אחד לא נפגע, אבל הקולט נשרף.` },
          pourquoi: { fr: `Jamais d'eau sur de l'huile en feu : l'eau se vaporise et projette l'huile enflammée.`, he: `אף פעם לא מים על שמן בוער: המים מתאדים ומעיפים את השמן הבוער.` } },
        { t: { fr: `Couper le gaz et poser un couvercle (ou un linge mouillé essoré) sur la poêle.`, he: `לסגור את הגז ולשים מכסה (או מגבת רטובה סחוטה) על המחבת.` },
          s: 3, suite: 'copine',
          pourquoi: { fr: `Feu d'huile : on coupe l'arrivée et on étouffe. Jamais d'eau, jamais de déplacement.`, he: `שריפת שמן: סוגרים את המקור וחונקים. אף פעם לא מים, אף פעם לא מזיזים.` } },
        { t: { fr: `Porter vite la poêle dehors.`, he: `להוציא מהר את המחבת החוצה.` },
          s: -1, suite: 'copine',
          pourquoi: { fr: `Piège : on se brûle et on renverse l'huile en feu. On ne déplace jamais une poêle qui brûle.`, he: `מלכודת: נכווים ושופכים את השמן הבוער. אף פעם לא מזיזים מחבת בוערת.` } },
      ],
      surTemps: { suite: 'copine', puis: { fr: `Les flammes touchent la hotte. Un Zadeck finit par couper le gaz et étouffer avec une couverture.`, he: `הלהבות מגיעות לקולט. Zadeck סוגר בסוף את הגז וחונק עם שמיכה.` } },
    },

    // ######################### TOUT LE MONDE #########################
    // =============================================================== 8
    copine: {
      titre: { fr: `À table`, he: `ליד השולחן` },
      temps: 60,
      texte: {
        fr: `Déjeuner. À la table de ton équipe, Yonathan raconte aux enfants sa soirée avec sa copine, avec des détails. Les enfants adorent et posent plein de questions. Il te fait un clin d'œil.`,
        he: `ארוחת צהריים. בשולחן של הקבוצה שלך, יונתן מספר לילדים על הערב שלו עם החברה שלו, עם פרטים. הילדים מתלהבים ושואלים המון שאלות. הוא קורץ לך.`,
      },
      choix: [
        { t: { fr: `Lui glisser discrètement à l'oreille d'arrêter.`, he: `ללחוש לו בשקט באוזן להפסיק.` },
          s: 1, suite: 'birkat',
          pourquoi: { fr: `Discret, mais les enfants voient le chuchotement et sentent le reproche. Détourner la conversation est plus fin.`, he: `בשקט, אבל הילדים רואים את הלחישה ומרגישים את הנזיפה. להסיט את השיחה זה עדין יותר.` } },
        { t: { fr: `Lancer un autre sujet qui embarque toute la table, et lui parler après, seul.`, he: `לפתוח נושא אחר שמסחף את כל השולחן, ולדבר איתו אחר כך, לבד.` },
          s: 3, suite: 'birkat',
          pourquoi: { fr: `Pas de recadrage devant les enfants : on détourne naturellement, puis on explique en privé que la vie perso des anims n'a pas sa place.`, he: `לא מעירים מול הילדים: מסיטים בטבעיות, ואז מסבירים בפרטיות שהחיים האישיים של המדריכים לא שייכים לכאן.` } },
        { t: { fr: `Sourire avec eux, et lui en parler plus tard.`, he: `לחייך איתם, ולדבר איתו אחר כך.` },
          s: -1, suite: 'birkat',
          pourquoi: { fr: `Piège : en souriant, tu valides. Les enfants retiennent que c'est un sujet normal avec les anims.`, he: `מלכודת: כשאתה מחייך, אתה מאשר. הילדים לומדים שזה נושא רגיל עם המדריכים.` } },
        { t: { fr: `Raconter toi aussi une anecdote perso, mais plus sage, pour changer d'ambiance.`, he: `לספר גם אתה סיפור אישי, אבל צנוע יותר, כדי לשנות אווירה.` },
          s: -1, suite: 'birkat',
          pourquoi: { fr: `On reste sur le terrain de la vie privée des anims : ça encourage les questions.`, he: `נשארים בתחום החיים הפרטיים של המדריכים: זה מעודד שאלות.` } },
      ],
      surTemps: { suite: 'birkat' },
    },

    // =============================================================== 9  ⏱
    birkat: {
      titre: { fr: `Le Birkat Hamazon`, he: `ברכת המזון` },
      temps: 15,
      texte: {
        fr: `Fin du repas. Tout le monde discute, certains se lèvent déjà. Personne ne lance le Birkat Hamazon. Le responsable du jour n'est pas là, et les anims autour de toi ne bougent pas.`,
        he: `סוף הארוחה. כולם מדברים, חלק כבר קמים. אף אחד לא מתחיל את ברכת המזון. האחראי היומי לא כאן, והמדריכים סביבך לא זזים.`,
      },
      choix: [
        { t: { fr: `Demander à un Zadeck de lancer le chant, et l'appuyer.`, he: `לבקש מ-Zadeck להתחיל לשיר, ולתמוך בו.` },
          s: 1, suite: 'story',
          pourquoi: { fr: `Valorisant, mais il faut d'abord obtenir le silence, et ça c'est le rôle de l'anim.`, he: `מכבד אותו, אבל קודם צריך להשיג שקט, וזה התפקיד של המדריך.` } },
        { t: { fr: `Demander à un anim plus ancien s'il veut lancer.`, he: `לשאול מדריך ותיק יותר אם הוא רוצה להתחיל.` },
          s: 1, suite: 'story',
          pourquoi: { fr: `Piège : respectueux de la hiérarchie, mais la salle part pendant ce temps. Dans le doute, on lance.`, he: `מלכודת: מכבד את ההיררכיה, אבל בינתיים האולם מתרוקן. בספק, מתחילים.` } },
        { t: { fr: `Te lever, faire le signal de silence et lancer toi-même.`, he: `לקום, לעשות סימן שקט ולהתחיל בעצמך.` },
          s: 3, suite: 'story',
          pourquoi: { fr: `Prendre l'initiative : n'importe quel anim peut et doit lancer. Attendre, c'est perdre la salle.`, he: `ליזום: כל מדריך יכול וצריך להתחיל. לחכות זה לאבד את האולם.` } },
        { t: { fr: `Attendre le responsable du jour.`, he: `לחכות לאחראי היומי.` },
          s: -1, suite: 'story',
          pourquoi: { fr: `Les enfants partent sans Birkat. L'absence d'un responsable n'est pas une excuse.`, he: `הילדים יוצאים בלי ברכה. היעדרות האחראי היא לא תירוץ.` } },
      ],
      surTemps: { suite: 'story', puis: { fr: `Les enfants sortent les uns après les autres. Le Birkat n'a pas été dit.`, he: `הילדים יוצאים אחד אחרי השני. לא בירכו ברכת המזון.` } },
    },

    // ######################### APRÈS-MIDI TERRAIN #########################
    // =============================================================== 10T  ⏱
    fugue: {
      variantes: [{ si: 'intendance', aller: 'brulure' }],
      titre: { fr: `Nathan a disparu`, he: `נתן נעלם` },
      temps: 15,
      texte: {
        fr: `16 h, fin du grand jeu. Il manque Nathan, 12 ans. Un enfant dit : « Il a dit qu'il en avait marre et qu'il rentrait chez lui à pied. » Le village est à 3 km, par la route.`,
        he: `16:00, סוף המשחק הגדול. חסר נתן, בן 12. ילד אומר: ״הוא אמר שנמאס לו ושהוא חוזר הביתה ברגל.״ הכפר במרחק 3 ק״מ, לאורך הכביש.`,
      },
      choix: [
        { t: { fr: `Partir seul en courant vers la route sans perdre une seconde, et appeler Dan en chemin.`, he: `לרוץ לבד לכיוון הכביש בלי לאבד שנייה, ולהתקשר לדן בדרך.` },
          s: 1, suite: 'retrouve',
          pourquoi: { fr: `Rapide, et Dan est prévenu. Mais seul, si Nathan est en crise, tu ne peux pas à la fois le gérer et appeler.`, he: `מהיר, ודן מעודכן. אבל לבד, אם נתן במשבר, אתה לא יכול גם לטפל בו וגם להתקשר.` } },
        { t: { fr: `Fouiller d'abord le camp (tentes, sanitaires) avant d'alerter.`, he: `קודם לחפש במחנה (אוהלים, שירותים) לפני שמתריעים.` },
          s: 0, suite: 'retard',
          pourquoi: { fr: `Piège : souvent l'enfant se cache au camp, mais là il a dit où il allait. On alerte d'abord, on fouille en même temps.`, he: `מלכודת: הרבה פעמים הילד מתחבא במחנה, אבל כאן הוא אמר לאן הוא הולך. קודם מתריעים, ומחפשים במקביל.` } },
        { t: { fr: `Prévenir Dan, confier le groupe à Yonathan, et partir à deux vers la route.`, he: `לעדכן את דן, להשאיר את הקבוצה ליונתן, ולצאת בשניים לכיוון הכביש.` },
          s: 3, suite: 'retrouve',
          pourquoi: { fr: `Fugue = urgence : chef de camp alerté, groupe encadré, recherche à deux sur la piste donnée.`, he: `בריחה = חירום: ראש המחנה מעודכן, הקבוצה בהשגחה, מחפשים בשניים לפי הכיוון שנאמר.` } },
        { t: { fr: `Envoyer les deux Zadeck sur la route, ils courent plus vite.`, he: `לשלוח את שני ה-Zadeck לכביש, הם רצים מהר יותר.` },
          s: -2, suite: 'retrouve',
          pourquoi: { fr: `Une recherche au bord d'une route, c'est la responsabilité des adultes.`, he: `חיפוש לצד כביש זו אחריות של מבוגרים.` } },
      ],
      surTemps: { suite: 'retard' },
    },

    // =============================================================== 11T (2 possibilités)
    retrouve: {
      titre: { fr: `Au bord de la route`, he: `בצד הכביש` },
      temps: 45,
      texte: {
        fr: `Nathan est retrouvé assis au bord de la route, un kilomètre plus loin. Il refuse de revenir : « Personne ne m'aime ici ! »`,
        he: `נתן נמצא יושב בצד הכביש, קילומטר משם. הוא מסרב לחזור: ״אף אחד לא אוהב אותי פה!״`,
      },
      choix: [
        { t: { fr: `Lui dire calmement qu'il doit revenir pour sa sécurité, et marcher avec lui.`, he: `להגיד לו ברוגע שהוא חייב לחזור בשביל הביטחון שלו, וללכת איתו.` },
          s: 2, suite: 'orage',
          pourquoi: { fr: `Sécurité d'abord, bien. Mais sans écoute, il recommencera : son message mérite une réponse.`, he: `ביטחון קודם, טוב. אבל בלי הקשבה, הוא יעשה את זה שוב: למסר שלו מגיעה תשובה.` } },
        { t: { fr: `T'asseoir avec lui, l'écouter, puis rentrer ensemble à son rythme.`, he: `לשבת איתו, להקשיב לו, ואז לחזור ביחד בקצב שלו.` },
          s: 3, suite: 'orage',
          pourquoi: { fr: `Une fugue est un message. Il est en sécurité avec toi : prends le temps d'écouter, il te dira peut-être pourquoi.`, he: `בריחה היא מסר. הוא בטוח איתך: קח זמן להקשיב, אולי הוא יספר לך למה.` } },
        { t: { fr: `Lui dire que Dan va appeler ses parents s'il ne revient pas.`, he: `להגיד לו שדן יתקשר להורים שלו אם הוא לא יחזור.` },
          s: -1, suite: 'orage',
          pourquoi: { fr: `Piège : la menace des parents peut marcher, ou être exactement ce qu'il veut (rentrer). On écoute d'abord.`, he: `מלכודת: האיום בהורים יכול לעבוד, או להיות בדיוק מה שהוא רוצה (לחזור הביתה). קודם מקשיבים.` } },
      ],
      surTemps: { suite: 'orage' },
    },

    retard: {
      titre: { fr: `Trente minutes perdues`, he: `חצי שעה אבודה` },
      temps: 15,
      texte: {
        fr: `Nathan n'est pas au camp. Trente minutes ont passé. Dan l'apprend par un enfant et arrive vers toi : « Pourquoi je ne suis pas au courant ? »`,
        he: `נתן לא במחנה. עברה חצי שעה. דן שומע על זה מילד ובא אליך: ״למה אני לא יודע על זה?״`,
      },
      choix: [
        { t: { fr: `Lui dire que tu voulais vérifier le camp pour ne pas l'inquiéter pour rien.`, he: `להגיד לו שרצית לבדוק את המחנה כדי לא להדאיג אותו סתם.` },
          s: 0, suite: 'orage', puis: { fr: `Nathan est retrouvé une heure plus tard à l'entrée du village.`, he: `נתן נמצא אחרי שעה בכניסה לכפר.` },
          pourquoi: { fr: `C'est sincère, mais ça reste une justification : la priorité est de lancer les recherches, l'explication viendra après.`, he: `זה כן, אבל זו הצדקה: העדיפות היא להתחיל לחפש, ההסבר יבוא אחר כך.` } },
        { t: { fr: `Tout lui dire, assumer, et organiser les recherches avec lui.`, he: `לספר לו הכול, לקחת אחריות, ולארגן איתו את החיפוש.` },
          s: 3, suite: 'orage', puis: { fr: `Nathan est retrouvé une heure plus tard à l'entrée du village. Dan a dû prévenir la police.`, he: `נתן נמצא אחרי שעה בכניסה לכפר. דן נאלץ להודיע למשטרה.` },
          pourquoi: { fr: `On rattrape l'erreur : vérité, puis action, sans perdre une minute de plus.`, he: `מתקנים את הטעות: אמת, ואז פעולה, בלי לאבד עוד דקה.` } },
        { t: { fr: `Dire que tu viens juste de t'en rendre compte.`, he: `להגיד שרק עכשיו שמת לב.` },
          s: -3, suite: 'orage', puis: { fr: `Nathan est retrouvé à l'entrée du village. Le soir, un enfant raconte à Dan que tu savais depuis 16 h.`, he: `נתן נמצא בכניסה לכפר. בערב ילד מספר לדן שידעת מ-16:00.` },
          pourquoi: { fr: `Mentir au chef de camp brise la confiance et fausse l'heure de disparition, essentielle pour la police.`, he: `שקר לראש המחנה שובר את האמון ומשבש את שעת ההיעלמות, שהיא חיונית למשטרה.` } },
      ],
      surTemps: { suite: 'orage' },
    },

    // =============================================================== 12T
    confidence: {
      titre: { fr: `Le secret de Nathan`, he: `הסוד של נתן` },
      temps: 60,
      texte: {
        fr: `Le soir, Nathan te prend à part : « Je suis parti parce qu'Ariel me frappe dans la tente quand vous n'êtes pas là. Mais promets-moi de ne rien dire, sinon ce sera pire. »`,
        he: `בערב, נתן לוקח אותך הצידה: ״ברחתי כי אריאל מרביץ לי באוהל כשאתם לא שם. אבל תבטיח לי שלא תגיד כלום, אחרת זה יהיה יותר גרוע.״`,
      },
      choix: [
        { t: { fr: `Aller parler à Ariel tout de suite.`, he: `ללכת לדבר עם אריאל מיד.` },
          s: 0, suite: 'douche',
          pourquoi: { fr: `Rapide, mais Nathan sera vu comme celui qui a parlé, et risque des représailles. C'est le chef de camp qui organise la réponse.`, he: `מהיר, אבל נתן ייראה כמי שסיפר, ויש סכנה לנקמה. ראש המחנה מארגן את התגובה.` } },
        { t: { fr: `Lui promettre de garder le secret pour garder sa confiance, et surveiller discrètement sa tente chaque soir.`, he: `להבטיח לו לשמור סוד כדי לשמור על האמון שלו, ולהשגיח בשקט על האוהל שלו כל ערב.` },
          s: -1, suite: 'douche',
          pourquoi: { fr: `Piège : promettre le secret, c'est s'engager à ne pas protéger. Un anim ne garde jamais pour lui une violence.`, he: `מלכודת: להבטיח סוד זה להתחייב לא להגן. מדריך אף פעם לא שומר לעצמו אלימות.` } },
        { t: { fr: `Le croire, lui dire que tu ne peux pas garder le secret, et en parler à Dan.`, he: `להאמין לו, להגיד שאתה לא יכול לשמור את הסוד, ולדבר עם דן.` },
          s: 3, suite: 'douche',
          pourquoi: { fr: `On croit l'enfant, on ne ment pas sur le secret, et on transmet au chef de camp pour une réponse protégée.`, he: `מאמינים לילד, לא משקרים לגבי הסוד, ומעבירים לראש המחנה לתגובה שמגינה עליו.` } },
        { t: { fr: `L'encourager à en parler lui-même à Dan.`, he: `לעודד אותו לספר לדן בעצמו.` },
          s: 0, suite: 'douche',
          pourquoi: { fr: `Il t'a choisi toi. Le renvoyer vers quelqu'un d'autre, c'est risquer qu'il se taise.`, he: `הוא בחר בך. לשלוח אותו למישהו אחר זה להסתכן שהוא ישתוק.` } },
      ],
      surTemps: { suite: 'douche' },
    },

    // ######################### APRÈS-MIDI INTENDANCE #########################
    // =============================================================== 10I  ⏱
    brulure: {
      titre: { fr: `L'eau bouillante`, he: `המים הרותחים` },
      temps: 15,
      texte: {
        fr: `Goûter. Eden, la Zadeck, verse l'eau bouillante pour le thé ; la casserole glisse. Shira, 9 ans, a la main et l'avant-bras ébouillantés. Elle hurle.`,
        he: `ארוחת ארבע. עדן, ה-Zadeck, מוזגת מים רותחים לתה; הסיר מחליק. לשירה, בת 9, נשפכו מים רותחים על היד והאמה. היא צורחת.`,
      },
      choix: [
        { t: { fr: `Mettre de la glace dessus tout de suite.`, he: `לשים עליה קרח מיד.` },
          s: -2, suite: 'eden',
          pourquoi: { fr: `La glace abîme encore la peau. Eau tempérée, pas glacée.`, he: `קרח פוגע עוד יותר בעור. מים פושרים-קרירים, לא קפואים.` } },
        { t: { fr: `Eau fraîche 15 minutes, enlever bague et bracelet, faire appeler {SOIN}.`, he: `לשים את הכווייה מתחת למים קרירים 15 דקות, להוריד טבעת וצמיד, ולבקש שיקראו ל{SOIN}.` },
          s: 3, suite: 'eden',
          pourquoi: { fr: `Refroidir tout de suite et longtemps (15 minutes), enlever ce qui serre avant que ça gonfle, puis faire évaluer.`, he: `לקרר מיד ולאורך זמן (15 דקות), להוריד מה שלוחץ לפני שזה מתנפח, ואז לתת לבדוק.` } },
        { t: { fr: `Mettre tout de suite la pommade anti-brûlure de la trousse pour calmer la douleur, puis un pansement stérile.`, he: `לשים מיד את המשחה לכוויות מהערכה כדי להרגיע את הכאב, ואז תחבושת סטרילית.` },
          s: -1, suite: 'eden',
          pourquoi: { fr: `Piège : la crème existe, mais d'abord on refroidit longtemps. Rien de gras sur une brûlure fraîche.`, he: `מלכודת: יש משחה, אבל קודם מקררים הרבה זמן. שום דבר שמנוני על כווייה טרייה.` } },
        { t: { fr: `Faire appeler {URG} tout de suite.`, he: `לבקש שיתקשרו מיד ל{URG}.` },
          s: 1, suite: 'eden',
          pourquoi: { fr: `Possible si c'est étendu, mais le geste qui compte, c'est l'eau, tout de suite. On fait les deux.`, he: `אפשרי אם זה נרחב, אבל מה שחשוב זה המים, מיד. עושים את שניהם.` } },
      ],
      surTemps: { suite: 'eden', puis: { fr: `Quelqu'un finit par mettre la main de Shira sous l'eau, mais deux minutes ont été perdues.`, he: `מישהו בסוף שם את היד של שירה מתחת למים, אבל אבדו שתי דקות.` } },
    },

    // =============================================================== 11I
    eden: {
      titre: { fr: `Eden en larmes`, he: `עדן בוכה` },
      temps: 45,
      texte: {
        fr: `Shira est soignée. Eden, la Zadeck (15 ans), pleure dans un coin : « C'est ma faute. » Deux enfants lui disent qu'elle aurait pu tuer Shira.`,
        he: `מטפלים בשירה. עדן, ה-Zadeck (בת 15), בוכה בפינה: ״זו אשמתי.״ שני ילדים אומרים לה שהיא יכלה להרוג את שירה.`,
      },
      choix: [
        { t: { fr: `Lui dire que ce n'est pas grave, et lui proposer de retourner animer pour se changer les idées.`, he: `להגיד לה שזה לא נורא, ולהציע לה לחזור להדריך כדי להתאוורר.` },
          s: 0, suite: 'intox',
          pourquoi: { fr: `Elle a besoin d'être entendue, pas renvoyée au travail. Et c'était sérieux : on en tire une leçon, sans culpabiliser.`, he: `היא צריכה שישמעו אותה, לא שישלחו אותה לעבוד. וזה היה רציני: לומדים מזה, בלי להאשים.` } },
        { t: { fr: `Lui retirer les tâches de cuisine jusqu'à la fin du camp, par prudence.`, he: `להוריד אותה ממשימות מטבח עד סוף המחנה, ליתר ביטחון.` },
          s: -1, suite: 'intox',
          pourquoi: { fr: `Piège : une sanction déguisée en prudence. Le vrai problème : une Zadeck seule avec de l'eau bouillante. C'est l'organisation des anims qui est en cause.`, he: `מלכודת: עונש שמתחפש לזהירות. הבעיה האמיתית: Zadeck לבד עם מים רותחים. זה הארגון של המדריכים.` } },
        { t: { fr: `Faire taire les accusations, la rassurer à l'écart, et reparler de sécurité plus tard.`, he: `להשתיק את ההאשמות, להרגיע אותה בצד, ולדבר על בטיחות אחר כך.` },
          s: 3, suite: 'intox',
          pourquoi: { fr: `On protège la Zadeck des accusations, on la soutient, puis on fait de l'accident un apprentissage.`, he: `מגינים על ה-Zadeck מההאשמות, תומכים בה, ואז הופכים את התאונה ללמידה.` } },
        { t: { fr: `Laisser Noa, responsable des Zadeck, s'en occuper.`, he: `לתת לנועה, האחראית על ה-Zadeck, לטפל בזה.` },
          s: 1, suite: 'intox',
          pourquoi: { fr: `Elle doit être informée, mais tu es là maintenant : un mot de soutien ne peut pas attendre.`, he: `צריך לעדכן אותה, אבל אתה כאן עכשיו: מילה של תמיכה לא יכולה לחכות.` } },
      ],
      surTemps: { suite: 'intox' },
    },

    // telephone2 : copie de « telephone » (créée plus bas), suite = douches

    // ######################### SOIRÉE (tout le monde) #########################
    // =============================================================== 13  ⏱
    veillee: {
      titre: { fr: `La veillée`, he: `פעילות הערב` },
      temps: 15,
      texte: {
        fr: `Veillée autour du feu. Deux enfants sortent des branches enflammées du feu et se les agitent sous le nez. Yonathan rigole avec eux.`,
        he: `פעילות ערב סביב המדורה. שני ילדים מוציאים ענפים בוערים מהמדורה ומנופפים בהם אחד מול השני. יונתן צוחק איתם.`,
      },
      choix: [
        { t: { fr: `Demander à Yonathan, à voix basse, de s'en occuper.`, he: `לבקש מיונתן, בשקט, לטפל בזה.` },
          s: 1, suite: 'coucher',
          pourquoi: { fr: `Il doit apprendre, mais le danger est immédiat : on intervient soi-même, on forme après.`, he: `הוא צריך ללמוד, אבל הסכנה מיידית: מתערבים בעצמך, ומלמדים אחר כך.` } },
        { t: { fr: `Lancer à Yonathan : « T'es anim ou pas ? »`, he: `להגיד ליונתן: ״אתה מדריך או לא?״` },
          s: -2, suite: 'coucher',
          pourquoi: { fr: `On humilie un anim devant les enfants, et les branches sont toujours en l'air.`, he: `משפילים מדריך מול הילדים, והענפים עדיין באוויר.` } },
        { t: { fr: `Arrêter la veillée et ramener tout le monde aux tentes : on ne joue pas avec le feu.`, he: `לעצור את פעילות הערב ולהחזיר את כולם לאוהלים: לא משחקים עם אש.` },
          s: -1, suite: 'coucher',
          pourquoi: { fr: `Piège : la sécurité est assurée, mais punir tout le monde pour deux enfants est disproportionné. Une règle rappelée suffit.`, he: `מלכודת: הבטיחות נשמרת, אבל להעניש את כולם בגלל שני ילדים זה מוגזם. מספיק להזכיר את הכלל.` } },
        { t: { fr: `Intervenir : « Les branches dans le feu. » Parler à Yonathan après.`, he: `להתערב: ״הענפים חוזרים למדורה.״ לדבר עם יונתן אחר כך.` },
          s: 3, suite: 'coucher',
          pourquoi: { fr: `Sécurité tout de suite, sans humilier personne. Le recadrage de l'anim se fait loin des enfants.`, he: `בטיחות מיד, בלי להשפיל אף אחד. את השיחה עם המדריך עושים רחוק מהילדים.` } },
      ],
      surTemps: { suite: 'coucher', puis: { fr: `Une étincelle brûle le bras d'un enfant. Rien de grave, mais il pleure toute la soirée.`, he: `ניצוץ שורף לילד את היד. שום דבר רציני, אבל הוא בוכה כל הערב.` } },
    },

    // =============================================================== 14 (selon le parcours)
    coucher: {
      variantes: [{ si: 'intendance', aller: 'nuitvide' }],
      titre: { fr: `Le coucher`, he: `ההשכבה` },
      temps: 45,
      texte: {
        fr: `22 h 30. Les enfants de ton équipe chahutent dans la tente depuis 20 minutes. Yonathan, à bout, crie : « Le prochain qui parle dort dehors ! »`,
        he: `22:30. הילדים בקבוצה שלך משתוללים באוהל כבר 20 דקות. יונתן, גמור, צועק: ״מי שמדבר עוד פעם ישן בחוץ!״`,
      },
      choix: [
        { t: { fr: `Laisser faire : la menace marche, ils se taisent enfin, et Yonathan garde son autorité devant eux.`, he: `לתת לזה לעבור: האיום עובד, הם סוף סוף שותקים, ויונתן שומר על הסמכות שלו מולם.` },
          s: 0, suite: 'sortie',
          pourquoi: { fr: `Piège : ça marche ce soir, mais une menace impossible détruit la crédibilité, et fait peur aux plus petits.`, he: `מלכודת: זה עובד הערב, אבל איום שאי אפשר לבצע הורס את האמינות, ומפחיד את הקטנים.` } },
        { t: { fr: `Dire aux enfants : « Personne ne dort dehors, Yonathan exagère. »`, he: `להגיד לילדים: ״אף אחד לא ישן בחוץ, יונתן מגזים.״` },
          s: -2, suite: 'sortie',
          pourquoi: { fr: `Règle d'or : on ne contredit pas un anim devant les enfants, même quand il a tort.`, he: `כלל הזהב: לא סותרים מדריך מול הילדים, גם כשהוא טועה.` } },
        { t: { fr: `Prendre le relais à côté de Yonathan avec le rituel du soir, puis lui parler.`, he: `להמשיך לצד יונתן עם טקס הלילה, ואז לדבר איתו.` },
          s: 3, suite: 'sortie',
          pourquoi: { fr: `On soutient le collègue épuisé sans le désavouer, et on ramène le calme par le rituel, pas la menace.`, he: `תומכים בעמית העייף בלי לבטל אותו, ומחזירים את השקט בעזרת טקס, לא איום.` } },
      ],
      surTemps: { suite: 'sortie' },
    },

    nuitvide: {
      titre: { fr: `Les tentes sans anims`, he: `אוהלים בלי מדריכים` },
      temps: 45,
      texte: {
        fr: `22 h 30, coucher. Tu passes devant les tentes : aucun anim. Tout le monde est au marabout pour préparer demain. Dans une tente, un enfant pleure.`,
        he: `22:30, השכבה. אתה עובר ליד האוהלים: אין אף מדריך. כולם באוהל הצוות (marabout) ומכינים את מחר. באחד האוהלים ילד בוכה.`,
      },
      choix: [
        { t: { fr: `Aller au marabout demander qu'on organise un tour de garde.`, he: `ללכת לאוהל הצוות ולבקש לארגן תורנות.` },
          s: 1, suite: 'sortie',
          pourquoi: { fr: `Piège : bonne idée, mais l'enfant qui pleure attend pendant ce temps, et les tentes restent seules.`, he: `מלכודת: רעיון טוב, אבל בינתיים הילד שבוכה מחכה, והאוהלים נשארים לבד.` } },
        { t: { fr: `Aller voir l'enfant qui pleure, et envoyer un message au marabout pour qu'un anim par équipe revienne.`, he: `ללכת לילד שבוכה, ולשלוח הודעה לאוהל הצוות שמדריך מכל קבוצה יחזור.` },
          s: 3, suite: 'sortie',
          pourquoi: { fr: `L'enfant d'abord, et on rétablit tout de suite une présence adulte aux tentes.`, he: `קודם הילד, ומחזירים מיד נוכחות של מבוגרים לאוהלים.` } },
        { t: { fr: `Rester seul aux tentes toute la soirée pour que les enfants ne soient pas seuls, et en parler à Dan demain matin.`, he: `להישאר לבד באוהלים כל הערב כדי שהילדים לא יהיו לבד, ולדבר עם דן מחר בבוקר.` },
          s: 1, suite: 'sortie',
          pourquoi: { fr: `Tu protèges les enfants, mais un anim seul pour tout le camp ne suffit pas : il faut alerter maintenant.`, he: `אתה שומר על הילדים, אבל מדריך אחד לכל המחנה לא מספיק: צריך להתריע עכשיו.` } },
      ],
      surTemps: { suite: 'sortie' },
    },

    // =============================================================== 15
    reunion: {
      titre: { fr: `La réunion d'anims`, he: `ישיבת הצוות` },
      temps: 90,
      texte: {
        fr: `Minuit, réunion d'anims. Dan demande : « Qu'est-ce qui n'a pas marché aujourd'hui ? » Silence. Yonathan regarde ses pieds : tout le monde sait qu'il a eu une journée difficile.`,
        he: `חצות, ישיבת צוות. דן שואל: ״מה לא עבד היום?״ שקט. יונתן מסתכל על הרגליים: כולם יודעים שהיה לו יום קשה.`,
      },
      choix: [
        { t: { fr: `Ne rien dire en réunion, mais parler à Yonathan en tête-à-tête après.`, he: `לא להגיד כלום בישיבה, אבל לדבר עם יונתן ביחידות אחר כך.` },
          s: 1, suite: 'pipi',
          pourquoi: { fr: `Bien pour Yonathan, mais l'équipe ne corrige pas son organisation. La réunion est faite pour ça.`, he: `טוב ליונתן, אבל הצוות לא מתקן את הארגון שלו. הישיבה נועדה לזה.` } },
        { t: { fr: `Lister les erreurs de Yonathan, pour l'aider à progresser.`, he: `לפרט את הטעויות של יונתן, כדי לעזור לו להשתפר.` },
          s: -2, suite: 'pipi',
          pourquoi: { fr: `Piège : sous couvert d'aide, on l'expose devant tous. Ses erreurs personnelles se traitent en privé.`, he: `מלכודת: בשם העזרה, חושפים אותו מול כולם. את הטעויות האישיות שלו מטפלים בפרטיות.` } },
        { t: { fr: `Parler des problèmes d'organisation que tu as vus, avec une solution, sans viser personne.`, he: `לדבר על בעיות הארגון שראית, עם פתרון, בלי לכוון לאף אחד.` },
          s: 3, suite: 'pipi',
          pourquoi: { fr: `Des faits, pas des reproches, et une solution. Yonathan, lui, aura sa discussion en privé.`, he: `עובדות, לא האשמות, ופתרון. עם יונתן מדברים בפרטיות.` } },
        { t: { fr: `Dire que la journée a été dure mais s'est bien passée, et féliciter l'équipe pour finir sur une note positive.`, he: `להגיד שהיום היה קשה אבל עבר טוב, ולהחמיא לצוות כדי לסיים בטון חיובי.` },
          s: -1, suite: 'pipi',
          pourquoi: { fr: `On cache les problèmes : ils reviendront demain.`, he: `מסתירים את הבעיות: הן יחזרו מחר.` } },
      ],
      surTemps: { suite: 'pipi' },
    },

    // ######################### NOUVELLES SITUATIONS (v4) #########################
    reveil: {
      titre: { fr: `Le réveil`, he: `ההשכמה` },
      temps: 60,
      texte: {
        fr: `7 h 45, rassemblement à 8 h. Eden, la Zadeck de ton équipe, dort encore. Les enfants de sa tente traînent en pyjama et se chamaillent.`,
        he: `7:45, המסדר ב-8:00. עדן, ה-Zadeck של הקבוצה שלך, עדיין ישנה. הילדים באוהל שלה מסתובבים בפיג׳מה ורבים.`,
      },
      choix: [
        { t: { fr: `La réveiller et lui rappeler discrètement ce qu'on attend d'elle.`, he: `להעיר אותה ולהזכיר לה בשקט מה מצפים ממנה.` },
          s: 3, suite: 'tfila',
          pourquoi: { fr: `Le Zadeck est en formation : on le responsabilise, sans le mettre en difficulté devant ses enfants.`, he: `ה-Zadeck בהכשרה: נותנים לו אחריות, בלי להביך אותו מול הילדים שלו.` } },
        { t: { fr: `Réveiller toi-même les enfants de sa tente, et la laisser dormir dix minutes de plus : elle a animé tard hier soir.`, he: `להעיר בעצמך את הילדים באוהל שלה, ולתת לה לישון עוד עשר דקות: היא הדריכה עד מאוחר אתמול.` },
          s: 1, suite: 'tfila',
          pourquoi: { fr: `Piège : c'est gentil, mais on lui retire son rôle. Un Zadeck qu'on décharge ne progresse pas.`, he: `מלכודת: זה נחמד, אבל לוקחים ממנה את התפקיד. Zadeck שמורידים ממנו אחריות לא מתקדם.` } },
        { t: { fr: `La réveiller et la recadrer fermement devant ses enfants.`, he: `להעיר אותה ולנזוף בה בתקיפות מול הילדים שלה.` },
          s: -2, suite: 'tfila',
          pourquoi: { fr: `Le Zadeck reste un jeune : le reprendre devant ses enfants lui fait perdre sa place.`, he: `ה-Zadeck עדיין נער: לנזוף בו מול הילדים גורם לו לאבד את מעמדו.` } },
        { t: { fr: `Demander à Raphaël, l'autre Zadeck, de la réveiller et de gérer sa tente.`, he: `לבקש מרפאל, ה-Zadeck השני, להעיר אותה ולטפל באוהל שלה.` },
          s: 0, suite: 'tfila',
          pourquoi: { fr: `On transfère le problème à un autre jeune, et Eden n'apprend rien. Accompagner les Zadeck, c'est le rôle de l'anim.`, he: `מעבירים את הבעיה לנער אחר, ועדן לא לומדת כלום. ללוות את ה-Zadeck זה התפקיד של המדריך.` } },
      ],
      surTemps: { suite: 'tfila', puis: { fr: `L'équipe arrive en retard au rassemblement. Dan te regarde.`, he: `הקבוצה מגיעה באיחור למסדר. דן מסתכל עליך.` } },
    },

    petitdej: {
      titre: { fr: `L'assiette vide`, he: `הצלחת המלאה` },
      temps: 60,
      texte: {
        fr: `Petit-déjeuner. Lior, 10 ans, ne touche pas à son assiette. Yonathan te glisse : « Hier soir non plus, il n'a rien mangé. » Lior dit juste qu'il n'a pas faim.`,
        he: `ארוחת בוקר. ליאור, בן 10, לא נוגע בצלחת. יונתן לוחש לך: ״גם אתמול בערב הוא לא אכל כלום.״ ליאור רק אומר שהוא לא רעב.`,
      },
      choix: [
        { t: { fr: `Insister gentiment pour qu'il mange au moins un morceau de pain et boive son chocolat.`, he: `להתעקש בעדינות שיאכל לפחות חתיכת לחם וישתה את השוקו.` },
          s: 1, suite: 'renfort',
          pourquoi: { fr: `On s'occupe de l'assiette, pas de la cause : deux repas sautés, c'est un signal à comprendre.`, he: `מטפלים בצלחת, לא בסיבה: שתי ארוחות שדילג עליהן זה סימן שצריך להבין.` } },
        { t: { fr: `Ne pas forcer, lui parler seul un moment, et prévenir {SOIN} et Dan.`, he: `לא להכריח, לדבר איתו לבד כמה רגעים, ולעדכן את {SOIN} ואת דן.` },
          s: 3, suite: 'renfort',
          pourquoi: { fr: `Ne plus manger, c'est un signal (mal du pays, maladie, souci). On écoute, on transmet, on surveille à plusieurs.`, he: `ילד שלא אוכל זה סימן (געגועים, מחלה, בעיה). מקשיבים, מעבירים הלאה, ומשגיחים ביחד.` } },
        { t: { fr: `Le noter dans le cahier de suivi, et regarder au déjeuner s'il mange.`, he: `לרשום את זה ביומן המעקב, ולבדוק בצהריים אם הוא אוכל.` },
          s: 0, suite: 'renfort',
          pourquoi: { fr: `Piège : noter est bien, mais attendre un 3e repas sans rien faire, c'est trop.`, he: `מלכודת: לרשום זה טוב, אבל לחכות לארוחה שלישית בלי לעשות כלום זה יותר מדי.` } },
        { t: { fr: `Lui dire qu'il ne quitte pas la table avant d'avoir fini.`, he: `להגיד לו שהוא לא קם מהשולחן לפני שהוא מסיים.` },
          s: -2, suite: 'renfort',
          pourquoi: { fr: `Forcer à manger crée un conflit et peut aggraver un trouble. Jamais de chantage autour de la nourriture.`, he: `להכריח לאכול יוצר עימות ויכול להחמיר בעיה. אף פעם לא סחטנות סביב אוכל.` } },
      ],
      surTemps: { suite: 'renfort' },
    },

    chaleur: {
      titre: { fr: `Le soleil`, he: `השמש` },
      temps: 30,
      texte: {
        fr: `Fin de matinée, plein soleil. Yanis, 9 ans, s'assoit à l'écart. Il est tout rouge, il a mal à la tête et vient de vomir. Il n'a pas de casquette.`,
        he: `סוף הבוקר, שמש חזקה. יאניס, בן 9, מתיישב בצד. הוא אדום לגמרי, כואב לו הראש והוא הקיא עכשיו. אין לו כובע.`,
      },
      choix: [
        { t: { fr: `L'allonger à l'ombre, le rafraîchir, le faire boire par petites gorgées, et faire venir {SOIN}.`, he: `להשכיב אותו בצל, לקרר אותו, לתת לו לשתות בלגימות קטנות, ולקרוא ל{SOIN}.` },
          s: 3, suite: 'telephone',
          pourquoi: { fr: `Coup de chaleur : ombre, rafraîchir, boire doucement, alerter. S'il devient confus : {URG}.`, he: `מכת חום: צל, קירור, שתייה לאט, להזעיק. אם הוא מתבלבל: {URG}.` } },
        { t: { fr: `Lui faire boire d'un coup une grande bouteille d'eau bien fraîche, puis le laisser se reposer à l'ombre jusqu'au repas.`, he: `לתת לו לשתות בבת אחת בקבוק גדול של מים קרים, ואז לתת לו לנוח בצל עד הארוחה.` },
          s: -1, suite: 'telephone',
          pourquoi: { fr: `Piège : il faut boire, mais par petites gorgées, sinon il revomit. Et {SOIN} doit le voir.`, he: `מלכודת: צריך לשתות, אבל בלגימות קטנות, אחרת הוא יקיא שוב. ו{SOIN} צריך לראות אותו.` } },
        { t: { fr: `Arrêter l'activité et mettre tout le groupe à l'ombre.`, he: `לעצור את הפעילות ולהעביר את כל הקבוצה לצל.` },
          s: 1, suite: 'telephone',
          pourquoi: { fr: `Bonne prévention pour les autres, mais Yanis a besoin d'un soin immédiat et de {SOIN}.`, he: `מניעה טובה לאחרים, אבל יאניס צריך טיפול מיידי ואת {SOIN}.` } },
        { t: { fr: `C'est la fatigue : il fera la sieste au temps calme.`, he: `זו עייפות: הוא ינוח בזמן המנוחה.` },
          s: -2, suite: 'telephone',
          pourquoi: { fr: `Rougeur, mal de tête et vomissements au soleil = coup de chaleur. Ça se traite tout de suite.`, he: `אדמומיות, כאב ראש והקאה בשמש = מכת חום. מטפלים בזה מיד.` } },
      ],
      surTemps: { suite: 'telephone', puis: { fr: `Yanis vomit de nouveau. Un Zadeck court chercher {SOIN}.`, he: `יאניס מקיא שוב. Zadeck רץ לקרוא ל{SOIN}.` } },
    },

    colis: {
      titre: { fr: `Le colis de bonbons`, he: `חבילת הממתקים` },
      temps: 45,
      texte: {
        fr: `Un parent a envoyé un colis à Noam, 11 ans : trois paquets de bonbons. Noam les distribue déjà à toute sa tente. Les colis doivent passer par les anims, et certains paquets n'ont pas de label casher.`,
        he: `הורה שלח חבילה לנועם, בן 11: שלוש שקיות ממתקים. נועם כבר מחלק אותם לכל האוהל. חבילות צריכות לעבור דרך המדריכים, ולחלק מהשקיות אין הכשר.`,
      },
      choix: [
        { t: { fr: `Garder les paquets avec un label casher, confisquer les autres.`, he: `להשאיר את השקיות עם הכשר, ולהחרים את האחרות.` },
          s: 1, suite: 'commande',
          pourquoi: { fr: `Tu vérifies la cacheroute, mais pas les allergies (fruits à coque…) : c'est pour ça que les colis passent par l'équipe.`, he: `בדקת כשרות, אבל לא אלרגיות (אגוזים…): בגלל זה החבילות עוברות דרך הצוות.` } },
        { t: { fr: `Récupérer les bonbons avec Noam, sans drame, et les donner à Dan.`, he: `לאסוף את הממתקים יחד עם נועם, בלי דרמה, ולתת אותם לדן.` },
          s: 3, suite: 'commande',
          pourquoi: { fr: `La règle est appliquée sans humilier. Dan vérifie cacheroute et allergies, puis les bonbons pourront être partagés.`, he: `הכלל נאכף בלי להשפיל. דן בודק כשרות ואלרגיות, ואז אפשר יהיה לחלק את הממתקים.` } },
        { t: { fr: `Le laisser finir de distribuer, c'est gentil de partager, et rappeler la règle pour la prochaine fois.`, he: `לתת לו לסיים לחלק, זה יפה לשתף, ולהזכיר את הכלל לפעם הבאה.` },
          s: 0, suite: 'commande',
          pourquoi: { fr: `Piège : on reste sympa, mais un enfant allergique ou un problème de cacheroute est peut-être déjà dans les bouches.`, he: `מלכודת: נשארים נחמדים, אבל אולי ילד אלרגי או בעיית כשרות כבר בפה.` } },
        { t: { fr: `Confisquer le colis devant toute la tente.`, he: `להחרים את החבילה מול כל האוהל.` },
          s: -1, suite: 'commande',
          pourquoi: { fr: `Noam n'a rien fait de mal exprès. On applique la règle sans l'afficher devant les autres.`, he: `נועם לא עשה משהו רע בכוונה. אוכפים את הכלל בלי להציג אותו מול כולם.` } },
      ],
      surTemps: { suite: 'commande' },
    },

    story: {
      titre: { fr: `La story`, he: `הסטורי` },
      temps: 60,
      texte: {
        fr: `Temps calme. Tu vois que Yonathan a posté une story Instagram : des photos des enfants de l'équipe, visages bien visibles, avec le nom du camp.`,
        he: `זמן מנוחה. אתה רואה שיונתן העלה סטורי לאינסטגרם: תמונות של ילדי הקבוצה, הפנים ברורות, עם שם המחנה.`,
      },
      choix: [
        { t: { fr: `Lui demander de la supprimer, sans en parler à Dan pour ne pas lui attirer d'ennuis.`, he: `לבקש ממנו למחוק, בלי לספר לדן כדי לא להכניס אותו לצרות.` },
          s: 1, suite: 'fugue',
          pourquoi: { fr: `Piège : la solidarité ne doit pas cacher un problème. Si un parent l'a vue, Dan sera pris au dépourvu.`, he: `מלכודת: סולידריות לא צריכה להסתיר בעיה. אם הורה ראה, דן יופתע.` } },
        { t: { fr: `Lui demander de flouter les visages et d'enlever le nom du camp.`, he: `לבקש ממנו לטשטש את הפנים ולהוריד את שם המחנה.` },
          s: 0, suite: 'fugue',
          pourquoi: { fr: `Mieux que rien, mais le principe reste : les photos des enfants ne vont pas sur un compte perso.`, he: `עדיף מכלום, אבל העיקרון נשאר: תמונות של ילדים לא עולות לחשבון אישי.` } },
        { t: { fr: `Lui demander de la supprimer tout de suite, et prévenir Dan.`, he: `לבקש ממנו למחוק מיד, ולעדכן את דן.` },
          s: 3, suite: 'fugue',
          pourquoi: { fr: `Droit à l'image : pas de photos d'enfants sur les réseaux perso. Dan doit savoir, des parents ont pu la voir.`, he: `הזכות לתמונה: אין תמונות של ילדים ברשתות אישיות. דן צריך לדעת, אולי הורים ראו.` } },
        { t: { fr: `Le signaler directement à Dan, sans lui en parler d'abord.`, he: `לדווח ישר לדן, בלי לדבר איתו קודם.` },
          s: 0, suite: 'fugue',
          pourquoi: { fr: `Dan doit savoir, mais commencer par parler au collègue, c'est plus juste, et la story disparaît plus vite.`, he: `דן צריך לדעת, אבל להתחיל בשיחה עם העמית זה הוגן יותר, והסטורי נעלם מהר יותר.` } },
      ],
      surTemps: { suite: 'fugue' },
    },

    orage: {
      titre: { fr: `L'orage`, he: `הסערה` },
      temps: 15,
      texte: {
        fr: `Grand jeu en forêt, en bordure du camp. Le ciel devient noir, un coup de tonnerre éclate tout près. Les enfants sont dispersés par équipes.`,
        he: `משחק גדול ביער, בקצה המחנה. השמיים משחירים, רעם חזק נשמע ממש קרוב. הילדים מפוזרים בקבוצות.`,
      },
      choix: [
        { t: { fr: `Regrouper tout le monde sous le grand chêne, à l'abri de la pluie, en attendant que ça passe.`, he: `לאסוף את כולם מתחת לאלון הגדול, מוגנים מהגשם, עד שזה יעבור.` },
          s: -2, suite: 'confidence',
          pourquoi: { fr: `Jamais sous un arbre isolé pendant un orage : c'est là que tombe la foudre.`, he: `אף פעם לא מתחת לעץ בודד בזמן סערה: שם נופל הברק.` } },
        { t: { fr: `Signal de rassemblement, compter, et rentrer tout le monde dans les bâtiments.`, he: `סימן מפגש, לספור, ולהכניס את כולם לבניינים.` },
          s: 3, suite: 'confidence',
          pourquoi: { fr: `On rassemble, on compte, on met à l'abri dans un bâtiment en dur.`, he: `אוספים, סופרים, ונכנסים למבנה סגור.` } },
        { t: { fr: `Rentrer en courant avec les enfants les plus proches, les autres suivront.`, he: `לרוץ פנימה עם הילדים הקרובים, האחרים יבואו אחריכם.` },
          s: 1, suite: 'confidence',
          pourquoi: { fr: `Piège : on met à l'abri, mais sans compter, on peut oublier une équipe dans la forêt.`, he: `מלכודת: נכנסים למחסה, אבל בלי לספור אפשר לשכוח קבוצה ביער.` } },
        { t: { fr: `Appeler Dan pour savoir s'il faut arrêter le jeu.`, he: `להתקשר לדן כדי לשאול אם לעצור את המשחק.` },
          s: 0, suite: 'confidence',
          pourquoi: { fr: `Le danger est immédiat : on met à l'abri d'abord, on prévient ensuite.`, he: `הסכנה מיידית: קודם נכנסים למחסה, ואז מעדכנים.` } },
      ],
      surTemps: { suite: 'confidence', puis: { fr: `La pluie tombe à verse. Les enfants rentrent seuls, trempés, par petits groupes.`, he: `גשם שוטף. הילדים חוזרים לבד, רטובים, בקבוצות קטנות.` } },
    },

    intox: {
      titre: { fr: `Les maux de ventre`, he: `כאבי הבטן` },
      temps: 30,
      texte: {
        fr: `Une heure après le goûter, trois enfants ont mal au ventre. Deux vomissent. Ils ont tous mangé à la même table.`,
        he: `שעה אחרי ארוחת ארבע, לשלושה ילדים כואבת הבטן. שניים מקיאים. כולם אכלו באותו שולחן.`,
      },
      choix: [
        { t: { fr: `Les emmener à {SOIN}, et jeter vite les restes du goûter pour que personne d'autre n'en mange.`, he: `לקחת אותם ל{SOIN}, ולזרוק מהר את שאריות הארוחה כדי שאף אחד אחר לא יאכל.` },
          s: 1, suite: 'telephone2',
          pourquoi: { fr: `Piège : jeter semble prudent, mais on détruit les preuves. On met de côté, on ne jette pas.`, he: `מלכודת: לזרוק נראה זהיר, אבל הורסים את הראיות. שומרים בצד, לא זורקים.` } },
        { t: { fr: `Les faire voir à {SOIN}, prévenir Dan, et mettre de côté les restes.`, he: `להראות אותם ל{SOIN}, לעדכן את דן, ולשמור בצד את השאריות.` },
          s: 3, suite: 'telephone2',
          pourquoi: { fr: `Plusieurs malades après le même repas = suspicion d'intoxication. On soigne, on alerte, on garde les restes pour comprendre.`, he: `כמה חולים אחרי אותה ארוחה = חשד להרעלה. מטפלים, מתריעים, ושומרים את השאריות כדי להבין.` } },
        { t: { fr: `Les coucher et surveiller : c'est sûrement la chaleur.`, he: `להשכיב אותם ולהשגיח: זה בטח החום.` },
          s: 0, suite: 'telephone2',
          pourquoi: { fr: `Trois enfants malades à la même table, ce n'est pas un hasard : il faut alerter.`, he: `שלושה ילדים חולים באותו שולחן זה לא מקרה: צריך להתריע.` } },
        { t: { fr: `Appeler tout de suite leurs parents.`, he: `להתקשר מיד להורים שלהם.` },
          s: -1, suite: 'telephone2',
          pourquoi: { fr: `Ce n'est pas le rôle de l'anim : Dan et {SOIN} informent les familles une fois la situation claire.`, he: `זה לא התפקיד של המדריך: דן ו{SOIN} מעדכנים את המשפחות כשהמצב ברור.` } },
      ],
      surTemps: { suite: 'telephone2' },
    },

    douche: {
      titre: { fr: `Les douches`, he: `המקלחות` },
      temps: 45,
      texte: {
        fr: `17 h, douches. En passant devant les sanitaires, tu vois que Yonathan est seul dans une cabine fermée avec Ariel, 9 ans, « pour l'aider à se laver les cheveux ». Personne d'autre autour.`,
        he: `17:00, מקלחות. כשאתה עובר ליד השירותים, אתה רואה שיונתן לבד בתא סגור עם אריאל, בן 9, ״כדי לעזור לו לחפוף את השיער״. אין אף אחד אחר מסביב.`,
      },
      choix: [
        { t: { fr: `Lui rappeler la règle en privé après les douches, sans en parler à Dan : il voulait juste aider.`, he: `להזכיר לו את הכלל בפרטיות אחרי המקלחות, בלי לספר לדן: הוא רק רצה לעזור.` },
          s: 1, suite: 'allergie',
          pourquoi: { fr: `Piège : rappeler la règle est bien, mais ce type de situation remonte toujours au chef de camp, même si tout va bien.`, he: `מלכודת: להזכיר את הכלל זה טוב, אבל מצב כזה תמיד מגיע לראש המחנה, גם אם הכול בסדר.` } },
        { t: { fr: `Rester devant la porte jusqu'à ce qu'ils sortent.`, he: `לעמוד ליד הדלת עד שהם יוצאים.` },
          s: 0, suite: 'allergie',
          pourquoi: { fr: `Tu sécurises le moment, mais la règle doit être rappelée et Dan prévenu.`, he: `אתה מאבטח את הרגע, אבל צריך להזכיר את הכלל ולעדכן את דן.` } },
        { t: { fr: `Lui demander de sortir et d'ouvrir la porte, puis en parler avec lui et avec Dan.`, he: `לבקש ממנו לצאת ולפתוח את הדלת, ואז לדבר על זה איתו ועם דן.` },
          s: 3, suite: 'allergie',
          pourquoi: { fr: `Règle de protection : un adulte n'est jamais seul avec un enfant hors de la vue des autres. Ça protège l'enfant ET l'anim.`, he: `כלל הגנה: מבוגר אף פעם לא לבד עם ילד מחוץ לטווח הראייה של אחרים. זה מגן על הילד וגם על המדריך.` } },
        { t: { fr: `Ne rien dire : il aide un petit.`, he: `לא להגיד כלום: הוא עוזר לקטן.` },
          s: -2, suite: 'allergie',
          pourquoi: { fr: `Même avec de bonnes intentions, cette situation met l'enfant et l'anim en danger. On ne la laisse jamais passer.`, he: `גם עם כוונות טובות, המצב הזה מסכן את הילד ואת המדריך. אף פעם לא נותנים לזה לעבור.` } },
      ],
      surTemps: { suite: 'allergie' },
    },

    allergie: {
      titre: { fr: `Le dîner`, he: `ארוחת הערב` },
      temps: 15,
      texte: {
        fr: `Au dîner, Yaël, 10 ans, allergique aux fruits à coque (c'est sur sa {FICHE}, son stylo d'adrénaline est chez {SOIN}), se met à tousser. Ses lèvres gonflent, elle respire mal.`,
        he: `בארוחת הערב יעל, בת 10, אלרגית לאגוזים (זה כתוב ב{FICHE} שלה, מזרק האדרנלין שלה אצל {SOIN}), מתחילה להשתעל. השפתיים שלה מתנפחות, וקשה לה לנשום.`,
      },
      choix: [
        { t: { fr: `Courir chercher Dan pour qu'il décide quoi faire, c'est lui le responsable.`, he: `לרוץ להביא את דן כדי שהוא יחליט מה לעשות, הוא האחראי.` },
          s: -1, suite: 'veillee',
          pourquoi: { fr: `Piège : prévenir le chef de camp, oui, mais en urgence vitale on agit d'abord. Et on ne laisse pas Yaël seule.`, he: `מלכודת: לעדכן את ראש המחנה, כן, אבל במצב מסכן חיים פועלים קודם. ולא משאירים את יעל לבד.` } },
        { t: { fr: `Faire apporter son stylo, appeler {URG}, rester avec elle assise.`, he: `לבקש שיביאו את המזרק, להתקשר ל{URG}, להישאר איתה בישיבה.` },
          s: 3, suite: 'veillee',
          pourquoi: { fr: `Lèvres qui gonflent + gêne respiratoire = réaction grave. Adrénaline selon son protocole, secours, position assise, jamais seule.`, he: `שפתיים מתנפחות + קושי בנשימה = תגובה קשה. אדרנלין לפי הפרוטוקול, חירום, ישיבה, אף פעם לא לבד.` } },
        { t: { fr: `L'allonger sur le dos et lui donner de l'eau.`, he: `להשכיב אותה על הגב ולתת לה מים.` },
          s: -2, suite: 'veillee',
          pourquoi: { fr: `Allongée, elle respire encore plus mal : position assise. Et l'eau ne fait rien contre l'allergie.`, he: `בשכיבה קשה לה עוד יותר לנשום: ישיבה. והמים לא עוזרים נגד האלרגיה.` } },
        { t: { fr: `Lui donner l'antihistaminique de la trousse et surveiller.`, he: `לתת לה את האנטיהיסטמין מהערכה ולהשגיח.` },
          s: 0, suite: 'veillee',
          pourquoi: { fr: `Pour une petite réaction, peut-être ; mais quand la respiration est touchée, c'est l'adrénaline et les secours.`, he: `לתגובה קלה אולי; אבל כשהנשימה נפגעת, צריך אדרנלין וחירום.` } },
      ],
      surTemps: { suite: 'veillee', puis: { fr: `Yonathan réagit à ta place et fait appeler les secours. Yaël part à l'hôpital.`, he: `יונתן מגיב במקומך ומבקש להזעיק עזרה. יעל נלקחת לבית החולים.` } },
    },

    sortie: {
      titre: { fr: `Un verre au village`, he: `משקה בכפר` },
      temps: 60,
      texte: {
        fr: `23 h, les enfants dorment. Avi et Myriam proposent : « On va boire un verre au village, Noa reste. » Il resterait 2 anims pour 40 enfants. Ils insistent pour que tu viennes.`,
        he: `23:00, הילדים ישנים. אבי ומרים מציעים: ״בואו נלך לשתות משהו בכפר, נועה נשארת.״ יישארו 2 מדריכים ל-40 ילדים. הם מתעקשים שתבוא.`,
      },
      choix: [
        { t: { fr: `Accepter, mais seulement une heure et sans alcool.`, he: `להסכים, אבל רק לשעה ובלי אלכוהול.` },
          s: -1, suite: 'reunion',
          pourquoi: { fr: `Le compromis ne règle rien : le camp reste sous-encadré, et Dan n'a rien autorisé.`, he: `הפשרה לא פותרת כלום: המחנה נשאר בלי מספיק השגחה, ודן לא אישר כלום.` } },
        { t: { fr: `Refuser pour toi, mais les laisser y aller : ce sont des adultes, ils sont libres de leur soirée.`, he: `לסרב בשבילך, אבל לתת להם ללכת: הם מבוגרים, הערב שלהם.` },
          s: 0, suite: 'reunion',
          pourquoi: { fr: `Piège : tu restes, mais tu laisses le camp sous-encadré la nuit. Sur un camp, on n'est jamais « en soirée libre ».`, he: `מלכודת: אתה נשאר, אבל משאיר את המחנה בלי מספיק השגחה בלילה. במחנה אף פעם לא ״בערב חופשי״.` } },
        { t: { fr: `Refuser, leur dire que le camp a besoin d'eux, et qu'une sortie se décide avec Dan.`, he: `לסרב, להגיד להם שהמחנה צריך אותם, ושיציאה מחליטים עם דן.` },
          s: 3, suite: 'reunion',
          pourquoi: { fr: `L'encadrement de nuit est une obligation. Une sortie se décide avec le chef de camp, et pas d'alcool quand on est responsable d'enfants.`, he: `השגחה בלילה היא חובה. על יציאה מחליטים עם ראש המחנה, ולא שותים אלכוהול כשאחראים על ילדים.` } },
        { t: { fr: `Aller prévenir Dan de leur projet tout de suite.`, he: `ללכת לספר לדן מיד על התוכנית שלהם.` },
          s: 1, suite: 'reunion',
          pourquoi: { fr: `Dan doit savoir s'ils partent, mais leur parler d'abord suffit souvent à les faire renoncer, sans conflit.`, he: `דן צריך לדעת אם הם יוצאים, אבל לדבר איתם קודם לרוב מספיק כדי שיוותרו, בלי עימות.` } },
      ],
      surTemps: { suite: 'reunion', puis: { fr: `Ils partent sans toi. Il reste 2 anims pour tout le camp.`, he: `הם יוצאים בלעדיך. נשארים 2 מדריכים לכל המחנה.` } },
    },

    pipi: {
      titre: { fr: `2 h du matin`, he: `2 בלילה` },
      temps: 60,
      texte: {
        fr: `2 h du matin. Eitan, 9 ans, te réveille en chuchotant, en larmes : il a fait pipi au lit. Il a peur que les autres de sa tente le sachent.`,
        he: `2 בלילה. איתן, בן 9, מעיר אותך בלחישה, בוכה: הוא הרטיב במיטה. הוא מפחד שהאחרים באוהל ידעו.`,
      },
      choix: [
        { t: { fr: `Lui donner un pyjama propre et le faire dormir à l'infirmerie pour le reste de la nuit.`, he: `לתת לו פיג׳מה נקייה ולתת לו לישון במרפאה עד הבוקר.` },
          s: 1, suite: 'fievre',
          pourquoi: { fr: `Discret cette nuit, mais il sera absent de sa tente au réveil : les autres poseront des questions.`, he: `בשקט הלילה, אבל בבוקר הוא לא יהיה באוהל: האחרים ישאלו שאלות.` } },
        { t: { fr: `Le rassurer, l'aider à se changer et changer les draps sans réveiller la tente.`, he: `להרגיע אותו, לעזור לו להחליף בגדים ולהחליף מצעים בלי להעיר את האוהל.` },
          s: 3, suite: 'fievre',
          pourquoi: { fr: `Discrétion totale : c'est fréquent en camp. On protège l'enfant de la honte, et on en parle à {SOIN} le lendemain.`, he: `דיסקרטיות מלאה: זה נפוץ במחנה. מגינים על הילד מבושה, ומדברים עם {SOIN} למחרת.` } },
        { t: { fr: `L'aider à se changer, et appeler ses parents demain pour savoir si ça lui arrive souvent.`, he: `לעזור לו להחליף בגדים, ולהתקשר מחר להורים שלו כדי לשאול אם זה קורה לו הרבה.` },
          s: 0, suite: 'fievre',
          pourquoi: { fr: `Piège : la question est utile, mais c'est {SOIN} ou Dan qui la pose (via la {FICHE} et les parents).`, he: `מלכודת: השאלה מועילה, אבל {SOIN} או דן שואלים אותה (דרך ה{FICHE} וההורים).` } },
        { t: { fr: `Lui dire de se changer seul, vous verrez demain.`, he: `להגיד לו להחליף לבד, ונראה מחר.` },
          s: -2, suite: 'fievre',
          pourquoi: { fr: `Il est venu vers toi en larmes : le renvoyer seul, c'est le laisser avec sa honte.`, he: `הוא בא אליך בוכה: לשלוח אותו לבד זה להשאיר אותו עם הבושה.` } },
      ],
      surTemps: { suite: 'fievre' },
    },

    fievre: {
      titre: { fr: `5 h du matin`, he: `5 בבוקר` },
      temps: 30,
      texte: {
        fr: `5 h du matin. Tamar vient te chercher : sa voisine de tente, Mia, 10 ans, est brûlante, elle tremble, la lumière lui fait mal aux yeux et elle a mal à la nuque.`,
        he: `5 בבוקר. תמר באה לקרוא לך: השכנה שלה באוהל, מיה, בת 10, בוערת מחום, רועדת, האור מכאיב לה בעיניים וכואב לה העורף.`,
      },
      choix: [
        { t: { fr: `Réveiller {SOIN} pour qu'il prenne sa température et décide de la suite.`, he: `להעיר את {SOIN} כדי שימדוד חום ויחליט על ההמשך.` },
          s: 1, suite: 'fin',
          pourquoi: { fr: `Piège : c'est le bon réflexe d'habitude, mais ces signes-là imposent d'appeler les secours sans attendre.`, he: `מלכודת: בדרך כלל זו התגובה הנכונה, אבל הסימנים האלה מחייבים להזעיק עזרה בלי לחכות.` } },
        { t: { fr: `Appeler {URG} et réveiller {SOIN} et Dan tout de suite.`, he: `להתקשר ל{URG} ולהעיר מיד את {SOIN} ואת דן.` },
          s: 3, suite: 'fin',
          pourquoi: { fr: `Fièvre + nuque douloureuse + lumière qui gêne = signes possibles de méningite. Urgence absolue, même à 5 h du matin.`, he: `חום + כאב בעורף + רגישות לאור = סימנים אפשריים לדלקת קרום המוח. חירום מוחלט, גם ב-5 בבוקר.` } },
        { t: { fr: `Lui donner de l'eau fraîche, la laisser dormir, et la faire voir à {SOIN} au réveil.`, he: `לתת לה מים קרים, לתת לה לישון, ולהראות אותה ל{SOIN} כשתתעורר.` },
          s: -2, suite: 'fin',
          pourquoi: { fr: `Ces signes ne peuvent pas attendre le matin : quelques heures peuvent tout changer.`, he: `הסימנים האלה לא יכולים לחכות לבוקר: כמה שעות יכולות לשנות הכול.` } },
        { t: { fr: `Appeler ses parents pour savoir si elle a déjà eu ça.`, he: `להתקשר להורים שלה כדי לשאול אם היה לה כבר דבר כזה.` },
          s: -1, suite: 'fin',
          pourquoi: { fr: `On perd du temps, et ce n'est pas à l'anim de le faire. Urgence d'abord.`, he: `מבזבזים זמן, וזה לא התפקיד של המדריך. קודם חירום.` } },
      ],
      surTemps: { suite: 'fin', puis: { fr: `Tamar va réveiller {SOIN} elle-même. Les secours sont appelés vingt minutes plus tard.`, he: `תמר הולכת להעיר את {SOIN} בעצמה. מזעיקים עזרה עשרים דקות אחר כך.` } },
    },
  },
};

// « telephone2 » = même situation que « telephone » pour le parcours intendance (12e choix) :
// la suite mène aux douches au lieu du terrain vide.
(function () {
  const S = window.SCENARIO.situations;
  const base = S.telephone;
  S.telephone2 = Object.assign({}, base, {
    clone: true,
    choix: base.choix.map((c) => Object.assign({}, c, { suite: 'douche' })),
    surTemps: Object.assign({}, base.surTemps, { suite: 'douche' }),
  });
})();
