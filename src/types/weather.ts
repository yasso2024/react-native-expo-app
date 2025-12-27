export interface Weather {
  id: number;
  name: string;
  main: {
    temp: number;
    feels_like?: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
  };
  wind: {
    speed: number;
  };
  weather: {
    icon: string;
    description: string;
  }[];
}
