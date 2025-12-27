import { View, Text, TouchableOpacity, StyleSheet, Image, Animated } from "react-native";
import { useState, useRef, useEffect } from "react";
import { Weather } from "../types/weather";
import { WEATHER_ICON_URL, COLORS } from "../utils/constants";

interface Props {
  weather: Weather;
  onRemove?: () => void;
}

export default function WeatherItem({ weather, onRemove }: Props) {
  const [open, setOpen] = useState(false);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const rotateValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(animatedHeight, {
        toValue: open ? 1 : 0,
        duration: 300,
        useNativeDriver: false,
      }),
      Animated.timing(rotateValue, {
        toValue: open ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [open]);

  const heightInterpolation = animatedHeight.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 150],
  });

  const rotate = rotateValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "180deg"],
  });

  const capitalizeFirst = (str: string) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity
        style={styles.header}
        onPress={() => setOpen(!open)}
        activeOpacity={0.7}
      >
        <View style={styles.headerContent}>
          <Image
            source={{ uri: `${WEATHER_ICON_URL}${weather.weather[0].icon}@2x.png` }}
            style={styles.icon}
          />
          <View style={styles.headerText}>
            <Text style={styles.cityName}>{weather.name}</Text>
            <Text style={styles.temperature}>{Math.round(weather.main.temp)}°C</Text>
            <Text style={styles.description}>
              {capitalizeFirst(weather.weather[0].description)}
            </Text>
          </View>
        </View>
        <View style={styles.headerActions}>
          {onRemove && (
            <TouchableOpacity
              style={styles.removeButton}
              onPress={(e) => {
                e.stopPropagation();
                onRemove();
              }}
            >
              <Text style={styles.removeButtonText}>✕</Text>
            </TouchableOpacity>
          )}
          <Animated.View style={{ transform: [{ rotate }] }}>
            <Text style={styles.arrow}>▼</Text>
          </Animated.View>
        </View>
      </TouchableOpacity>

      <Animated.View style={[styles.detailsContainer, { maxHeight: heightInterpolation }]}>
        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>🌬 Vent</Text>
            <Text style={styles.detailValue}>{weather.wind.speed} m/s</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>💧 Humidité</Text>
            <Text style={styles.detailValue}>{weather.main.humidity}%</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>📊 Pression</Text>
            <Text style={styles.detailValue}>{weather.main.pressure} hPa</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>🌡️ Ressenti</Text>
            <Text style={styles.detailValue}>
              {Math.round(weather.main.feels_like || weather.main.temp)}°C
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>⬆️ Max</Text>
            <Text style={styles.detailValue}>
              {Math.round(weather.main.temp_max)}°C
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>⬇️ Min</Text>
            <Text style={styles.detailValue}>
              {Math.round(weather.main.temp_min)}°C
            </Text>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    marginVertical: 8,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 15,
  },
  headerContent: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  icon: {
    width: 60,
    height: 60,
    marginRight: 15,
  },
  headerText: {
    flex: 1,
  },
  cityName: {
    fontSize: 18,
    fontWeight: "bold",
    color: COLORS.text,
    marginBottom: 4,
  },
  temperature: {
    fontSize: 24,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 2,
  },
  description: {
    fontSize: 14,
    color: "#666",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  removeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: "#fee",
    justifyContent: "center",
    alignItems: "center",
  },
  removeButtonText: {
    color: "#c33",
    fontSize: 16,
    fontWeight: "bold",
  },
  arrow: {
    fontSize: 16,
    color: COLORS.primary,
  },
  detailsContainer: {
    overflow: "hidden",
  },
  details: {
    padding: 15,
    paddingTop: 0,
    borderTopWidth: 1,
    borderTopColor: "#f0f0f0",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  detailLabel: {
    fontSize: 15,
    color: "#666",
  },
  detailValue: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.text,
  },
});
