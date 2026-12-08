// =====================================================================
//  CONFIGURATION FIREBASE  (voir GUIDE.md, étape 2)
//
//  Remplace les lignes entre "DEBUT" et "FIN" par le bloc
//  "const firebaseConfig = { ... };" copié depuis la console Firebase.
//  Vérifie qu'il contient bien une ligne  databaseURL: "https://....".
//
//  Tant que ce n'est pas fait, le site marche en « mode test local » :
//  tout fonctionne, mais seulement entre les onglets d'un même navigateur.
// =====================================================================

// ----- DEBUT -----
const firebaseConfig = {
  apiKey: "AIzaSyBPsB7hvDJLGKnkI0Sv2ubvyeM8NG9_PdU",
  authDomain: "stage-anim.firebaseapp.com",
  databaseURL: "https://stage-anim-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "stage-anim",
  storageBucket: "stage-anim.firebasestorage.app",
  messagingSenderId: "418906760456",
  appId: "1:418906760456:web:d4afbcf19711705fb6b8bd"
};
// ----- FIN -----

window.FIREBASE_CONFIG = firebaseConfig;
