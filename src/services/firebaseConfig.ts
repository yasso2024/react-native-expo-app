import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// Vérification des variables d'environnement
const requiredEnvVars = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
};

// Vérifier que toutes les variables sont définies
const missingVars = Object.entries(requiredEnvVars)
  .filter(([_, value]) => !value)
  .map(([key]) => key);

if (missingVars.length > 0) {
  console.error(
    "❌ Variables d'environnement Firebase manquantes:",
    missingVars.join(", ")
  );
  console.error(
    "⚠️  Assurez-vous que le fichier .env existe et contient toutes les variables EXPO_PUBLIC_FIREBASE_*"
  );
  console.error(
    "💡 Redémarrez le serveur Expo après avoir modifié le fichier .env"
  );
}

// Configuration Firebase depuis les variables d'environnement
const firebaseConfig = {
  apiKey: requiredEnvVars.apiKey || "",
  authDomain: requiredEnvVars.authDomain || "",
  projectId: requiredEnvVars.projectId || "",
  storageBucket: requiredEnvVars.storageBucket || "",
  messagingSenderId: requiredEnvVars.messagingSenderId || "",
  appId: requiredEnvVars.appId || "",
};

// Initialisation Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
} catch (error: any) {
  console.error("❌ Erreur lors de l'initialisation Firebase:", error.message);
  throw new Error(
    "Configuration Firebase invalide. Vérifiez votre fichier .env et redémarrez l'application."
  );
}

// Auth Firebase
export const auth = getAuth(app);

// Provider Google
export const googleProvider = new GoogleAuthProvider();
