import {
  View,
  TextInput,
  FlatList,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Text,
  Keyboard,
} from "react-native";
import { useState } from "react";
import { getWeatherByCity } from "../services/weatherService";
import WeatherItem from "../components/WeatherItem";
import Loader from "../components/Loader";
import { Weather } from "../types/weather";
import { COLORS } from "../utils/constants";
import { signOut } from "firebase/auth";
import { auth } from "../services/firebaseConfig";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";

type WeatherScreenProps = NativeStackScreenProps<RootStackParamList, "Weather">;

export default function WeatherScreen({ navigation }: WeatherScreenProps) {
  const [city, setCity] = useState("");
  const [data, setData] = useState<Weather[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const searchWeather = async () => {
    if (!city.trim()) {
      Alert.alert("Erreur", "Veuillez entrer le nom d'une ville");
      return;
    }

    try {
      setLoading(true);
      setError(null);
      Keyboard.dismiss();
      const result = await getWeatherByCity(city.trim());
      
      // Vérifier si la ville existe déjà dans la liste
      const existingIndex = data.findIndex((item) => item.name.toLowerCase() === result.name.toLowerCase());
      
      if (existingIndex >= 0) {
        // Remplacer la ville existante
        const newData = [...data];
        newData[existingIndex] = result;
        setData(newData);
      } else {
        // Ajouter la nouvelle ville
        setData([result, ...data]);
      }
      
      setCity("");
    } catch (err: any) {
      setError(err.message || "Erreur lors de la recherche");
      Alert.alert("Erreur", err.message || "Ville non trouvée");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigation.replace("Login");
    } catch (error: any) {
      Alert.alert("Erreur", "Erreur lors de la déconnexion");
    }
  };

  const removeCity = (cityName: string) => {
    setData(data.filter((item) => item.name !== cityName));
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🌤️ Recherche Météo</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutButton}>
          <Text style={styles.logoutText}>Déconnexion</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          placeholder="Rechercher une ville..."
          placeholderTextColor="#999"
          style={styles.input}
          onChangeText={setCity}
          value={city}
          onSubmitEditing={searchWeather}
          returnKeyType="search"
          editable={!loading}
        />
        <TouchableOpacity
          style={[styles.searchButton, loading && styles.searchButtonDisabled]}
          onPress={searchWeather}
          disabled={loading || !city.trim()}
        >
          <Text style={styles.searchButtonText}>🔍</Text>
        </TouchableOpacity>
      </View>

      {error && (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>⚠️ {error}</Text>
        </View>
      )}

      {loading && <Loader />}

      {data.length === 0 && !loading && (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>🔍 Recherchez une ville pour voir la météo</Text>
        </View>
      )}

      <FlatList
        data={data}
        keyExtractor={(item) => `${item.id}-${item.name}`}
        renderItem={({ item }) => (
          <WeatherItem weather={item} onRemove={() => removeCity(item.name)} />
        )}
        contentContainerStyle={data.length === 0 ? styles.emptyList : styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 15,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: COLORS.text,
  },
  logoutButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  logoutText: {
    color: COLORS.primary,
    fontSize: 14,
    fontWeight: "600",
  },
  searchContainer: {
    flexDirection: "row",
    padding: 15,
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 15,
    borderRadius: 10,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  searchButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  searchButtonDisabled: {
    opacity: 0.5,
  },
  searchButtonText: {
    fontSize: 20,
  },
  errorContainer: {
    backgroundColor: "#fee",
    padding: 10,
    marginHorizontal: 15,
    marginBottom: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#fcc",
  },
  errorText: {
    color: "#c33",
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 40,
  },
  emptyText: {
    fontSize: 16,
    color: "#999",
    textAlign: "center",
  },
  list: {
    padding: 15,
    paddingTop: 0,
  },
  emptyList: {
    flexGrow: 1,
  },
});
