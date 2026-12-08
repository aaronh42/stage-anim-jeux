/* =====================================================================
   QUESTIONS DU QUIZ (Jeopardy)
   ---------------------------------------------------------------------
   Thèmes et questions : Aaron.
   Pas de réponses ici : Aaron les a avec lui et corrige lui-même.

   Pour modifier : écran formateur → « ✏️ Modifier les questions ».
   (Ou ici directement, en gardant les guillemets " " autour des textes.)

   5 thèmes, et pour chaque thème 3 questions : niveau 1, 2, 3 points.
   Les champs « _he » sont la version en hébreu (facultatifs).
   ===================================================================== */
window.QUESTIONS_EXEMPLE = {
  exemple: false,
  themes: [
    { titre: "Chabbat", titre_he: "שבת", questions: [
      { q: "Peut-on autoriser les lampes torches pendant Chabbat pour s'éclairer ?",
        q_he: "האם מותר להשתמש בפנס בשבת כדי להאיר?" },
      { q: "Cite 5 interdits de Chabbat.",
        q_he: "ציינו 5 איסורים של שבת." },
      { q: "A-t-on le droit de se doucher pendant Chabbat ?",
        q_he: "האם מותר להתקלח בשבת?" }
    ]},
    { titre: "Casheroute", titre_he: "כשרות", questions: [
      { q: "Le fromage doit-il avoir un tampon de casheroute ?",
        q_he: "האם גבינה צריכה הכשר?" },
      { q: "Peut-on donner un goûter lacté après un déjeuner viande, si 4 heures se sont écoulées ?",
        q_he: "האם אפשר לתת ארוחת ארבע חלבית אחרי ארוחת צהריים בשרית, אם עברו 4 שעות?" },
      { q: "On cuisine des pâtes dans une casserole viande, mais propre. Peut-on rajouter du fromage sur les pâtes ?",
        q_he: "מבשלים פסטה בסיר בשרי אבל נקי. האם מותר להוסיף גבינה על הפסטה?" }
    ]},
    { titre: "Tefila", titre_he: "תפילה", questions: [
      { q: "Combien d'offices doit-on faire pendant une semaine de camp ?",
        q_he: "כמה תפילות צריך להתפלל בשבוע של מחנה?" },
      { q: "Cite 3 tefilot de Chabbat.",
        q_he: "ציינו 3 תפילות של שבת." },
      { q: "Récite par cœur « Hallelou El bekodcho ».",
        q_he: "אמרו בעל פה את ״הללו אל בקדשו״." }
    ]},
    { titre: "Berakha", titre_he: "ברכות", questions: [
      { q: "Quelle berakha fait-on après un goûter de gâteaux ?",
        q_he: "איזו ברכה מברכים אחרי ארוחת ארבע של עוגות?" },
      { q: "Dans quel cas doit-on faire Motsi ?",
        q_he: "מתי מברכים המוציא?" },
      { q: "Quelle berakha fait-on avant et après avoir mangé du riz ?",
        q_he: "איזו ברכה מברכים לפני ואחרי אכילת אורז?" }
    ]},
    { titre: "Jeûne", titre_he: "צום", questions: [
      { q: "Vrai ou faux : si un jeûne tombe pendant le camp, les enfants doivent jeûner.",
        q_he: "נכון או לא נכון: אם צום חל בזמן המחנה, הילדים חייבים לצום." },
      { q: "Vrai ou faux : dans les jours qui précèdent Ticha BeAv, on peut manger de la viande pour goûter avant Chabbat les plats de Chabbat.",
        q_he: "נכון או לא נכון: בימים שלפני תשעה באב מותר לאכול בשר כדי לטעום את תבשילי השבת לפני שבת." },
      { q: "Raconte l'histoire du 17 Tamouz et du 9 Av.",
        q_he: "ספרו את סיפור י״ז בתמוז ותשעה באב." }
    ]}
  ]
};
