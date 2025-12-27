import axios from "axios";
import { Weather } from "../types/weather";

const API_KEY = process.env.EXPO_PUBLIC_OPENWEATHER_API_KEY;

if (!API_KEY) {
  throw new Error("EXPO_PUBLIC_OPENWEATHER_API_KEY is not defined in .env file");
}

export const getWeatherByCity = async (city: string): Promise<Weather> => {
  try {
    const response = await axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: city,
        appid: API_KEY,
        units: "metric",
        lang: "fr",
      },
    });
    return response.data;
  } catch (error: any) {
    if (error.response?.status === 404) {
      throw new Error("Ville non trouvée");
    }
    if (error.response?.status === 401) {
      throw new Error("Clé API invalide");
    }
    throw new Error("Erreur lors de la récupération des données météo");
  }
};
