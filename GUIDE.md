# Mettre le site « Stage anim » en ligne (gratuit, sans coder)

Il y a deux services gratuits à créer **une seule fois** (environ 15 minutes) :

- **Firebase** (Google) : le « tableau » partagé où les téléphones envoient leurs réponses et où l'écran formateur les lit en direct.
- **Netlify** : l'hébergeur qui met le dossier `site` en ligne à une adresse du type `https://stage-anim.netlify.app`.

Les deux se font avec ton compte Google (ou un e-mail) et sans carte bancaire.

---

## Étape 0 (facultatif) : essayer tout de suite sur ton ordinateur

Attention : **Safari bloque les fichiers ouverts depuis l'ordinateur** (page vide avec juste une barre sombre). Utilise **Google Chrome** pour cet essai, ou passe directement à l'étape 3 (Netlify), qui marche dans tous les navigateurs.

1. Décompresse `site.zip`.
2. Ouvre `site/swipe/admin.html` dans Chrome (clic droit → Ouvrir avec → Google Chrome), clique « Créer une partie » et note le code (ex. `ABCD`).
3. Dans un **autre onglet**, ouvre `site/swipe/index.html`, tape le code, un prénom, et joue. Ouvre d'autres onglets pour simuler d'autres joueurs.

Un bandeau orange « Mode test local » s'affiche : c'est normal tant que Firebase n'est pas configuré. Dans ce mode, les téléphones ne peuvent pas encore se connecter.

## Étape 1 : créer la base Firebase

1. Va sur <https://console.firebase.google.com> et connecte-toi avec ton compte Google.
2. **Créer un projet** → nom : `stage-anim` → tu peux **désactiver Google Analytics** → Créer.
3. Dans le menu de gauche : **Créer (Build) → Realtime Database** → **Créer une base de données**.
   - Emplacement : **Belgique (europe-west1)**.
   - Choisis **Démarrer en mode verrouillé** → Activer.
4. Onglet **Règles** : efface tout et colle le contenu du fichier `database.rules.json` (dans le dossier `site`), puis **Publier**.

## Étape 2 : relier le site à Firebase

1. Clique sur la **roue dentée ⚙️ → Paramètres du projet**.
2. En bas, section « Vos applications », clique sur l'icône **`</>`** (Web).
3. Nom : `site`. Ne coche **pas** « Firebase Hosting ». Clique **Enregistrer l'application**.
4. Firebase affiche un bloc qui commence par `const firebaseConfig = {`. Copie **uniquement ce bloc**, de `const firebaseConfig = {` jusqu'à `};`.
5. Ouvre `site/commun/config.js` avec le Bloc-notes (Windows) ou TextEdit (Mac), remplace la ligne
   `const firebaseConfig = null;`
   par le bloc copié, puis enregistre.
6. Vérifie que le bloc contient une ligne `databaseURL: "https://...firebasedatabase.app"`. Si elle n'y est pas, ajoute-la à la main : l'adresse est affichée en haut de la page Realtime Database (elle commence par `https://stage-anim-...`).

Si tu préfères, envoie-moi simplement le bloc copié et je fais la modification pour toi.

## Étape 3 : mettre en ligne avec Netlify

1. Va sur <https://app.netlify.com/drop>.
2. **Glisse le dossier `site` entier** dans la zone prévue.
3. Crée un compte gratuit quand Netlify le propose (« claim », le plus simple : « Sign up with Google ») : sans ça, le site ne reste pas en ligne.
4. Netlify te donne une adresse au hasard (ex. `https://glowing-cat-123.netlify.app`). Pour la changer : **Site configuration → Change site name** → par ex. `stage-anim`.

## Le jour du stage

- Sur l'ordinateur relié au vidéoprojecteur, ouvre **`https://TON-SITE.netlify.app/swipe/admin.html`**.
- **Créer une partie** en choisissant le mode : **📽️ projeté au tableau** (les médias passent sur l'écran avec le son, un par un, les téléphones servent juste à répondre ; chrono au choix, qui démarre à la fin des vidéos) ou **📱 sur les téléphones** (chacun à son rythme). Le QR code s'affiche. Les animateurs le scannent, tapent leur prénom et apparaissent à l'écran.
- **▶ Lancer la partie** → chacun swipe à son rythme (ordre au hasard pour chacun). Tu vois la progression de chacun en direct.
- **🏆 Afficher le classement** → podium à l'écran, chaque téléphone affiche son rang.
- **🔎 Débrief** → média par média : répartition des réponses, « Révéler la réponse » (barre Espace), % de bonnes réponses, et si tu veux, qui s'est trompé. « Vue d'ensemble » montre tous les médias avec leur % ; « Trier : les plus ratés d'abord » est pratique pour cibler la discussion. Les flèches ← → du clavier changent de média.

Conseils :
- Le jeu pèse environ 25 Mo par joueur (surtout les vidéos). Prévois un Wi-Fi, ou préviens les animateurs que ça consomme un peu de données.
- Les vidéos démarrent sans son ; le joueur touche 🔇 pour activer le son.
- Si un joueur recharge la page ou ferme son navigateur, il reprend là où il en était.

## Modifier le jeu plus tard

- **Commentaires de débrief** : dans `site/swipe/medias.js`, remplis `"commentaire": ""` pour chaque média (le champ `fichier_origine` te dit de quel fichier il s'agit). Le commentaire s'affiche à l'écran quand tu révèles la réponse.
- **Ajouter ou changer des photos/vidéos** : envoie-les-moi (même règle de nom gauche/droite) et je te renvoie un dossier à jour.
- **Remettre en ligne** : sur Netlify, ouvre ton site → onglet **Deploys** → glisse à nouveau le dossier `site`. L'adresse ne change pas.

## Limites à connaître

- La page formateur n'a pas de mot de passe : quelqu'un qui connaît l'adresse `.../swipe/admin.html` pourrait l'ouvrir. Ne la partage pas (on pourra ajouter un code si besoin).
- Firebase gratuit accepte 100 connexions simultanées, largement assez pour un groupe de stage.
