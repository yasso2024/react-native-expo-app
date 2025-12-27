import { useState } from "react";
import {
  View,
  TextInput,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import {
  signInWithEmailAndPassword,
  signInWithCredential,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import { COLORS } from "../utils/constants";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

// Nécessaire pour Google Sign-In avec Expo
WebBrowser.maybeCompleteAuthSession();

type LoginScreenProps = NativeStackScreenProps<RootStackParamList, "Login">;

export default function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  const [request, response, promptAsync] = Google.useAuthRequest({
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID,
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID,
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID,
  });

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }

    // Validation de l'email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Erreur", "Veuillez entrer un email valide");
      return;
    }

    // Validation du mot de passe
    if (password.length < 6) {
      Alert.alert("Erreur", "Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    try {
      setLoading(true);
      
      if (isSignUp) {
        // Créer un nouveau compte
        await createUserWithEmailAndPassword(auth, email, password);
        Alert.alert("Succès", "Compte créé avec succès !");
      } else {
        // Se connecter
        await signInWithEmailAndPassword(auth, email, password);
      }
      
      navigation.replace("Weather");
    } catch (error: any) {
      let errorMessage = "Erreur de connexion";
      
      switch (error.code) {
        case "auth/user-not-found":
          errorMessage = "Aucun compte trouvé avec cet email. Voulez-vous créer un compte ?";
          break;
        case "auth/wrong-password":
          errorMessage = "Mot de passe incorrect";
          break;
        case "auth/invalid-email":
          errorMessage = "Email invalide";
          break;
        case "auth/invalid-credential":
          errorMessage = "Email ou mot de passe incorrect";
          break;
        case "auth/email-already-in-use":
          errorMessage = "Cet email est déjà utilisé. Connectez-vous plutôt.";
          break;
        case "auth/weak-password":
          errorMessage = "Le mot de passe est trop faible. Utilisez au moins 6 caractères.";
          break;
        case "auth/network-request-failed":
          errorMessage = "Erreur de connexion réseau. Vérifiez votre connexion internet.";
          break;
        default:
          errorMessage = error.message || "Une erreur est survenue. Veuillez réessayer.";
      }
      
      Alert.alert("Erreur", errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      const result = await promptAsync();
      
      if (result.type === "success" && result.authentication?.idToken) {
        const { idToken } = result.authentication;
        const credential = GoogleAuthProvider.credential(idToken);
        await signInWithCredential(auth, credential);
        navigation.replace("Weather");
      } else if (result.type === "error") {
        const errorMessage = result.error?.message || "Erreur lors de la connexion Google";
        Alert.alert("Erreur", errorMessage);
      } else if (result.type === "cancel") {
        // L'utilisateur a annulé, pas besoin d'afficher d'erreur
      }
    } catch (error: any) {
      Alert.alert("Erreur", error.message || "Erreur lors de la connexion Google");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>🌤️ Météo App</Text>
        <Text style={styles.subtitle}>
          {isSignUp ? "Créez un compte" : "Connectez-vous pour continuer"}
        </Text>

        <View style={styles.form}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
            onChangeText={setEmail}
            value={email}
            editable={!loading}
          />

          <View style={styles.passwordContainer}>
            <TextInput
              placeholder="Mot de passe"
              placeholderTextColor="#999"
              secureTextEntry={!showPassword}
              style={styles.inputPassword}
              onChangeText={setPassword}
              value={password}
              editable={!loading}
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.showButton}
            >
              <Text style={styles.showButtonText}>
                {showPassword ? "Masquer" : "Afficher"}
              </Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>
                {isSignUp ? "Créer un compte" : "Se connecter"}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.switchButton}
            onPress={() => setIsSignUp(!isSignUp)}
            disabled={loading}
          >
            <Text style={styles.switchButtonText}>
              {isSignUp
                ? "Déjà un compte ? Se connecter"
                : "Pas de compte ? Créer un compte"}
            </Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>OU</Text>
            <View style={styles.dividerLine} />
          </View>

          <TouchableOpacity
            style={[styles.googleButton, loading && styles.buttonDisabled]}
            onPress={handleGoogleSignIn}
            disabled={loading || !request}
          >
            <Text style={styles.googleButtonText}>🔵 Continuer avec Google</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 40,
    color: "#666",
  },
  form: {
    width: "100%",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  inputPassword: {
    flex: 1,
    padding: 15,
    fontSize: 16,
  },
  showButton: {
    paddingHorizontal: 15,
  },
  showButtonText: {
    color: COLORS.primary,
    fontSize: 14,
  },
  button: {
    backgroundColor: COLORS.primary,
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#ddd",
  },
  dividerText: {
    marginHorizontal: 15,
    color: "#999",
    fontSize: 14,
  },
  googleButton: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
  },
  googleButtonText: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "600",
  },
  switchButton: {
    marginTop: 15,
    alignItems: "center",
  },
  switchButtonText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "500",
  },
});
