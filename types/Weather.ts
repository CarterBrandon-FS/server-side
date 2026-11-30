export interface WeatherCondition {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface CurrentWeather {
  name: string;
  sys: {
    country: string;
    sunrise: number;
    sunset: number;
  };

  main: {
    temp: number;
    feels_like: number;
    temp_min: number;
    temp_max: number;
    humidity: number;
    pressure: number;
    sea_level: number;
    grnd_level: number;
  };
  weather: WeatherCondition[];
  wind: {
    speed: number;
    direction: number;
  };
  visibility: number;
}

export interface Forecastitems {
  dt: number;
  dt_txt: string;
  main: {
    temp: number;
    feels_like: number;
    humidity: number;
  };

  weather: WeatherCondition[];
  wind: {
    speed: number;
  };
  population: number;
}

export interface WeatherData {
  location: {
    name: string;
    state?: string;
    country: string;
    lat: number;
    lon: number;
  };
  current: CurrentWeather;
  forecast: {
    list: Forecastitems[];
  };

  tempSymbol: string;
}
