# 🌤️ Application Météo React Native

Une application mobile React Native avec TypeScript permettant de rechercher et afficher les informations météorologiques pour différentes villes, avec authentification Firebase (email/password et Google Sign-In).

## 📋 Fonctionnalités

### 🔐 Écran de Connexion
- Authentification par email/mot de passe avec Firebase Authentication
- Connexion Google (Google Sign-In)
- Interface utilisateur moderne et intuitive
- Gestion des erreurs d'authentification

### 🌡️ Écran de Recherche Météo
- Recherche de villes par nom
- Affichage des résultats sous forme de liste
- Cartes météo expandables/réductibles avec animations fluides
- Informations météorologiques de base (ville, température, icône)
- Informations détaillées (humidité, vent, pression, température ressentie, min/max)
- Animations de chargement pendant les appels API
- Gestion appropriée des états d'erreur
- Possibilité d'ajouter plusieurs villes
- Suppression de villes de la liste

## 🚀 Installation

### Prérequis
- Node.js (v14 ou supérieur)
- npm ou yarn
- Expo CLI (`npm install -g expo-cli`)
- Un compte Firebase
- Un compte OpenWeatherMap (gratuit)

### Étapes d'installation

1. **Cloner ou télécharger le projet**
   ```bash
   cd my-app
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Configurer Firebase**
   - Allez sur [Firebase Console](https://console.firebase.google.com)
   - Créez un nouveau projet ou utilisez un projet existant
   - Activez l'authentification :
     - Allez dans "Authentication" > "Sign-in method"
     - Activez "Email/Password"
     - Activez "Google" et configurez les paramètres
   - Récupérez vos clés de configuration :
     - Allez dans "Project Settings" > "General"
     - Dans "Your apps", créez une nouvelle app Web si nécessaire
     - Copiez les valeurs de configuration

4. **Configurer Google Sign-In**
   - Dans Firebase Console, allez dans "Authentication" > "Sign-in method" > "Google"
   - Configurez les OAuth consent screen si nécessaire
   - Pour Expo, vous devrez configurer les Client IDs :
     - Web Client ID (depuis Firebase)
     - iOS Client ID (si vous testez sur iOS)
     - Android Client ID (si vous testez sur Android)

5. **Obtenir une clé API OpenWeatherMap**
   - Allez sur [OpenWeatherMap](https://openweathermap.org/api)
   - Créez un compte gratuit
   - Générez une clé API
   - La clé gratuite permet 60 appels/minute

6. **Configurer les variables d'environnement**
   - Copiez le fichier `.env.example` vers `.env`
   ```bash
   cp .env.example .env
   ```
   - Éditez le fichier `.env` et remplissez toutes les valeurs :
   ```env
   EXPO_PUBLIC_FIREBASE_API_KEY=votre_clé_api_firebase
   EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=votre_projet.firebaseapp.com
   EXPO_PUBLIC_FIREBASE_PROJECT_ID=votre_project_id
   EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=votre_projet.appspot.com
   EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=votre_messaging_sender_id
   EXPO_PUBLIC_FIREBASE_APP_ID=votre_app_id
   
   EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID=votre_google_web_client_id
   EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID=votre_google_ios_client_id
   EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID=votre_google_android_client_id
   
   EXPO_PUBLIC_OPENWEATHER_API_KEY=votre_clé_openweather
   ```

7. **Démarrer l'application**
   ```bash
   npm start
   ```
   - Scannez le QR code avec l'application Expo Go sur votre téléphone
   - Ou appuyez sur `a` pour Android, `i` pour iOS, ou `w` pour web

## 📱 Utilisation

1. **Connexion**
   - Entrez votre email et mot de passe, ou
   - Cliquez sur "Continuer avec Google" pour vous connecter avec Google

2. **Recherche météo**
   - Entrez le nom d'une ville dans le champ de recherche
   - Appuyez sur "Rechercher" ou appuyez sur Entrée
   - Les résultats s'affichent sous forme de cartes
   - Cliquez sur une carte pour voir les détails (expand/collapse)
   - Cliquez sur le bouton "✕" pour supprimer une ville de la liste

## 🛠️ Technologies utilisées

- **React Native** - Framework mobile
- **TypeScript** - Typage statique
- **Expo** - Outils et services pour React Native
- **Firebase Authentication** - Authentification (email/password et Google)
- **OpenWeatherMap API** - Données météorologiques
- **React Navigation** - Navigation entre écrans
- **Axios** - Requêtes HTTP
- **Animated API** - Animations fluides

## 📁 Structure du projet

```
my-app/
├── src/
│   ├── components/          # Composants réutilisables
│   │   ├── Loader.tsx       # Composant de chargement
│   │   └── WeatherItem.tsx  # Carte météo avec animations
│   ├── navigation/          # Configuration de navigation
│   │   └── AppNavigator.tsx # Navigateur principal
│   ├── screens/             # Écrans de l'application
│   │   ├── LoginScreen.tsx  # Écran de connexion
│   │   └── WeatherScreen.tsx # Écran de recherche météo
│   ├── services/            # Services et API
│   │   ├── firebaseConfig.ts # Configuration Firebase
│   │   └── weatherService.ts # Service météo
│   ├── types/               # Types TypeScript
│   │   └── weather.ts       # Types pour les données météo
│   └── utils/               # Utilitaires
│       └── constants.ts     # Constantes (couleurs, URLs)
├── App.tsx                  # Point d'entrée de l'application
├── package.json             # Dépendances
├── tsconfig.json            # Configuration TypeScript
├── .env                     # Variables d'environnement (non versionné)
├── .env.example             # Exemple de variables d'environnement
└── README.md                # Ce fichier
```

## 🔒 Sécurité

- Les secrets sont stockés dans le fichier `.env` qui n'est **pas versionné** (voir `.gitignore`)
- Ne partagez jamais votre fichier `.env` ou vos clés API
- Utilisez des variables d'environnement pour toutes les clés sensibles

## 🐛 Dépannage

### Erreur "Firebase: Error (auth/invalid-api-key)"
**Causes possibles :**
1. Le fichier `.env` n'existe pas ou n'est pas à la racine du projet
2. Les variables d'environnement ne sont pas chargées
3. Le serveur Expo n'a pas été redémarré après modification du `.env`

**Solutions :**
1. Vérifiez que le fichier `.env` existe à la racine du projet (même niveau que `package.json`)
2. Vérifiez que toutes les variables commencent par `EXPO_PUBLIC_`
3. **Redémarrez complètement le serveur Expo :**
   ```bash
   # Arrêtez le serveur (Ctrl+C)
   # Puis redémarrez avec cache nettoyé
   expo start -c
   ```
4. Vérifiez le contenu de votre `.env` - assurez-vous qu'il n'y a pas d'espaces autour du `=`
   ```env
   # ✅ Correct
   EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSy...
   
   # ❌ Incorrect (espaces)
   EXPO_PUBLIC_FIREBASE_API_KEY = AIzaSy...
   ```
5. Vérifiez dans la console du terminal si des messages d'erreur concernant les variables manquantes apparaissent

### L'authentification ne fonctionne pas
- Vérifiez que Firebase Authentication est bien activé dans la console Firebase
- Vérifiez que les variables d'environnement Firebase sont correctement configurées
- Pour Google Sign-In, assurez-vous que les Client IDs sont corrects
- Vérifiez que vous avez bien redémarré le serveur après avoir modifié le `.env`

### Les données météo ne s'affichent pas
- Vérifiez que votre clé API OpenWeatherMap est valide
- Vérifiez que vous n'avez pas dépassé la limite d'appels (60/minute pour le plan gratuit)
- Vérifiez votre connexion internet

### Erreurs de build
- Supprimez `node_modules` et réinstallez : `rm -rf node_modules && npm install`
- Nettoyez le cache Expo : `expo start -c`
- Supprimez le dossier `.expo` et redémarrez : `rm -rf .expo && expo start -c`

## 📝 Notes

- L'application utilise l'API gratuite d'OpenWeatherMap (60 appels/minute)
- Pour la production, considérez l'utilisation d'un plan payant si nécessaire
- Les animations sont optimisées pour une performance fluide

## 📄 Licence

Ce projet est un exemple éducatif.

## 👨‍💻 Auteur

Application développée avec React Native et TypeScript.

